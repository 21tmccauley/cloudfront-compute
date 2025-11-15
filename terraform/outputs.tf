output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID"
  value       = aws_cloudfront_distribution.website.id
}

output "cloudfront_domain_name" {
  description = "CloudFront distribution domain name"
  value       = aws_cloudfront_distribution.website.domain_name
}

output "cloudfront_url" {
  description = "Full CloudFront URL"
  value       = "https://${aws_cloudfront_distribution.website.domain_name}"
}

output "s3_bucket_name" {
  description = "S3 bucket name"
  value       = aws_s3_bucket.website.id
}

output "s3_bucket_arn" {
  description = "S3 bucket ARN"
  value       = aws_s3_bucket.website.arn
}

output "cloudfront_function_name" {
  description = "CloudFront Function name"
  value       = aws_cloudfront_function.ab_test.name
}

output "cloudfront_function_arn" {
  description = "CloudFront Function ARN"
  value       = aws_cloudfront_function.ab_test.arn
}

output "deployment_instructions" {
  description = "Instructions for deploying the website"
  value = <<-EOT
    
    To deploy your website:
    
    1. Build your site:
       npm run build
    
    2. Upload files to S3:
       aws s3 sync dist/ s3://${aws_s3_bucket.website.id} --delete
    
    Or use Terraform with the aws-cli provisioner (not recommended for production)
    or upload files manually through the AWS Console.
    
    Your CloudFront URL: https://${aws_cloudfront_distribution.website.domain_name}
    
    Note: CloudFront distribution takes 5-15 minutes to deploy initially.
  EOT
}

output "cloudbrute_demo_buckets" {
  description = "List of demo bucket names for CloudBrute scanning"
  value = {
    for k, v in aws_s3_bucket.cloudbrute_demo : k => {
      name = v.id
      arn  = v.arn
      url  = "https://${v.id}.s3.amazonaws.com"
    }
  }
}

output "cloudbrute_scan_hints" {
  description = "Suggested keywords and domains for CloudBrute scanning"
  value = {
    suggested_domains = [
      replace(var.bucket_name, "-", "."),
      replace(var.bucket_name, "-", ""),
      length(split("-", var.bucket_name)) > 0 ? split("-", var.bucket_name)[0] : var.bucket_name
    ]
    suggested_keywords = ["dev", "test", "staging", "prod", "demo"]
    bucket_prefixes = [
      for k, v in var.cloudbrute_demo_buckets : v.prefix
    ]
  }
}

