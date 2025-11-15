variable "aws_region" {
  description = "AWS region for resources"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name of the project (used for resource naming)"
  type        = string
  default     = "ab-test-website"
}

variable "bucket_name" {
  description = "Name of the S3 bucket (must be globally unique)"
  type        = string
}

variable "cloudfront_aliases" {
  description = "List of CNAME aliases for CloudFront distribution (leave empty for default CloudFront domain)"
  type        = list(string)
  default     = []
}

variable "acm_certificate_arn" {
  description = "ARN of ACM certificate for custom domain (optional, only needed if using cloudfront_aliases)"
  type        = string
  default     = ""
}

variable "tags" {
  description = "Tags to apply to resources"
  type        = map(string)
  default = {
    Project     = "A/B Testing"
    Environment = "Production"
    ManagedBy   = "Terraform"
  }
}

variable "cloudbrute_demo_buckets" {
  description = "Map of S3 buckets to create for CloudBrute demonstration. Buckets should use predictable naming patterns."
  type = map(object({
    prefix      = string  # Prefix like "dev", "test", "staging"
    public      = bool
    add_content = bool
  }))
  default = {
    "dev-bucket" = {
      prefix      = "dev"
      public      = true
      add_content = true
    }
    "test-bucket" = {
      prefix      = "test"
      public      = true
      add_content = true
    }
    "staging-bucket" = {
      prefix      = "staging"
      public      = false  # Private but listable - shows different results
      add_content = true
    }
  }
}

