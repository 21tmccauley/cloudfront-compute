terraform {
  required_version = ">= 1.0"
  
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    null = {
      source  = "hashicorp/null"
      version = "~> 3.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# S3 Bucket for hosting static files
resource "aws_s3_bucket" "website" {
  bucket = var.bucket_name

  tags = var.tags
}

# Block all public access (required for CloudFront OAC)
resource "aws_s3_bucket_public_access_block" "website" {
  bucket = aws_s3_bucket.website.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# Enable versioning (optional but recommended)
resource "aws_s3_bucket_versioning" "website" {
  bucket = aws_s3_bucket.website.id

  versioning_configuration {
    status = "Enabled"
  }
}

# Origin Access Control (OAC) for CloudFront
resource "aws_cloudfront_origin_access_control" "website" {
  name                              = "${var.project_name}-oac"
  description                       = "OAC for ${var.project_name} S3 bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

# CloudFront Function for A/B testing logic
resource "aws_cloudfront_function" "ab_test" {
  name    = "${var.project_name}-ab-test-logic"
  runtime = "cloudfront-js-2.0"
  comment = "A/B testing logic for ${var.project_name}"
  publish = true
  code    = file("${path.module}/../ab_test_function.js")
}

# CloudFront Cache Policy for A/B testing
resource "aws_cloudfront_cache_policy" "ab_test" {
  name        = "${var.project_name}-ab-test-cache-policy"
  comment     = "Cache policy for A/B testing with cookies and query strings"
  default_ttl = 86400
  max_ttl     = 31536000
  min_ttl     = 0

  parameters_in_cache_key_and_forwarded_to_origin {
    enable_accept_encoding_brotli = true
    enable_accept_encoding_gzip   = true

    cookies_config {
      cookie_behavior = "whitelist"
      cookies {
        items = ["ab-test-group"]
      }
    }

    headers_config {
      header_behavior = "none"
    }

    query_strings_config {
      query_string_behavior = "whitelist"
      query_strings {
        items = ["version"]
      }
    }
  }
}

# CloudFront Distribution
resource "aws_cloudfront_distribution" "website" {
  enabled             = true
  is_ipv6_enabled     = true
  comment             = "CloudFront distribution for ${var.project_name} A/B testing"
  default_root_object = "index.html"
  
  aliases = var.cloudfront_aliases

  origin {
    domain_name              = aws_s3_bucket.website.bucket_regional_domain_name
    origin_id                = "S3-${aws_s3_bucket.website.bucket}"
    origin_access_control_id = aws_cloudfront_origin_access_control.website.id
  }

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "S3-${aws_s3_bucket.website.bucket}"

    viewer_protocol_policy = "redirect-to-https"
    compress               = true
    cache_policy_id        = aws_cloudfront_cache_policy.ab_test.id

    # Associate CloudFront Function
    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.ab_test.arn
    }
  }

  # Custom error pages (optional)
  custom_error_response {
    error_code         = 404
    response_code      = 200
    response_page_path = "/index.html"
  }

  custom_error_response {
    error_code         = 403
    response_code      = 200
    response_page_path = "/index.html"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = length(var.cloudfront_aliases) == 0

    # If using custom domain, uncomment and configure:
    # acm_certificate_arn      = var.acm_certificate_arn
    # ssl_support_method       = "sni-only"
    # minimum_protocol_version = "TLSv1.2_2021"
  }

  tags = var.tags
}

# S3 Bucket Policy - allows CloudFront to access bucket
data "aws_iam_policy_document" "s3_policy" {
  statement {
    sid    = "AllowCloudFrontServicePrincipal"
    effect = "Allow"

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    actions = ["s3:GetObject"]

    resources = ["${aws_s3_bucket.website.arn}/*"]

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.website.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "website" {
  bucket = aws_s3_bucket.website.id
  policy = data.aws_iam_policy_document.s3_policy.json
}

# Build and deploy website files to S3
resource "null_resource" "deploy_website" {
  depends_on = [
    aws_s3_bucket.website,
    aws_s3_bucket_policy.website,
    aws_cloudfront_distribution.website
  ]

  triggers = {
    # Rebuild when these files change
    ab_test_function = filemd5("${path.module}/../ab_test_function.js")
    package_json     = filemd5("${path.module}/../package.json")
    # Rebuild on every apply (you can remove this for conditional builds)
    always_run = timestamp()
  }

  provisioner "local-exec" {
    command = <<-EOT
      echo "Building website..."
      cd ${path.module}/..
      if (-not (Test-Path node_modules)) {
        npm install
      }
      npm run build
      echo "Uploading website files to S3 bucket: ${aws_s3_bucket.website.id}..."
      aws s3 sync dist/ s3://${aws_s3_bucket.website.id} --delete --region ${var.aws_region}
      echo "Invalidating CloudFront cache..."
      aws cloudfront create-invalidation --distribution-id ${aws_cloudfront_distribution.website.id} --paths "/*" --region ${var.aws_region}
      echo "Website deployment complete! CloudFront cache invalidated."
    EOT

    interpreter = ["PowerShell", "-Command"]
  }

  provisioner "local-exec" {
    when    = destroy
    command = <<-EOT
      echo "Skipping cleanup of S3 bucket contents on destroy"
    EOT

    interpreter = ["PowerShell", "-Command"]
  }
}

