# Terraform Infrastructure for A/B Testing Website

This directory contains Terraform configuration to provision the complete AWS infrastructure for the CloudFront A/B testing project:

- **S3 Bucket** - Private bucket for hosting static files
- **CloudFront Distribution** - CDN with edge computing
- **CloudFront Function** - A/B testing logic at the edge
- **Origin Access Control (OAC)** - Secure S3 access
- **Cache Policy** - Configured for cookies and query strings

## Prerequisites

1. **AWS CLI** configured with credentials
2. **Terraform** installed (>= 1.0)
3. **AWS Account** with permissions to create:
   - S3 buckets
   - CloudFront distributions
   - CloudFront functions
   - IAM policies

## Quick Start

1. **Configure variables:**
   ```bash
   cd terraform
   cp terraform.tfvars.example terraform.tfvars
   # Edit terraform.tfvars and set a unique bucket_name
   ```

2. **Initialize Terraform:**
   ```bash
   terraform init
   ```

3. **Review the plan:**
   ```bash
   terraform plan
   ```

4. **Apply the infrastructure:**
   ```bash
   terraform apply
   ```

5. **Deploy your website:**
   
   Terraform automatically builds and deploys your website on `terraform apply`. No manual steps needed!
   
   **Manual deployment** (if not using Terraform automation):
   ```bash
   # From project root
   npm run build
   aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete
   ```

## Configuration

### Required Variables

- `bucket_name` - Must be globally unique (e.g., `my-ab-test-12345`)

### Optional Variables

- `aws_region` - AWS region (default: `us-east-1`)
- `project_name` - Used for resource naming (default: `ab-test-website`)
- `cloudfront_aliases` - Custom domain CNAMEs (requires ACM certificate)
- `acm_certificate_arn` - Certificate ARN for custom domains
- `tags` - Resource tags

## Outputs

After applying, Terraform will output:

- `cloudfront_domain_name` - CloudFront domain (e.g., `d1234567890.cloudfront.net`)
- `cloudfront_url` - Full URL (e.g., `https://d1234567890.cloudfront.net`)
- `s3_bucket_name` - S3 bucket name
- `cloudfront_function_name` - Function name

## Deployment Workflow

1. **Initial Setup (one-time):**
   ```bash
   terraform init
   terraform apply
   ```

2. **Deploy Website Updates:**
   ```bash
   # Build the site
   npm run build
   
   # Upload to S3
   aws s3 sync dist/ s3://$(terraform -chdir=terraform output -raw s3_bucket_name) --delete
   
   # Invalidate CloudFront cache (optional, but recommended)
   aws cloudfront create-invalidation \
     --distribution-id $(terraform -chdir=terraform output -raw cloudfront_distribution_id) \
     --paths "/*"
   ```

## Custom Domain Setup

To use a custom domain:

1. Request an ACM certificate in `us-east-1` (required for CloudFront)
2. Add certificate ARN to `terraform.tfvars`:
   ```hcl
   acm_certificate_arn = "arn:aws:acm:us-east-1:..."
   cloudfront_aliases = ["example.com", "www.example.com"]
   ```
3. Update DNS with CNAME records pointing to CloudFront domain
4. Run `terraform apply`

## Updating the CloudFront Function

If you modify `ab_test_function.js`:

1. Update the file
2. Run `terraform apply` - Terraform will detect the change and update the function

## Troubleshooting

### CloudFront deployment takes a long time
- Normal! CloudFront distributions take 5-15 minutes to deploy initially
- Check status: `aws cloudfront get-distribution --id <DISTRIBUTION_ID>`

### S3 bucket name already exists
- S3 bucket names are globally unique
- Change `bucket_name` in `terraform.tfvars` to something unique

### Permission errors
- Ensure your AWS credentials have necessary permissions
- Check IAM policies for S3, CloudFront, and IAM permissions

## Cleanup

To destroy all resources:

```bash
terraform destroy
```

**Warning:** This will delete the S3 bucket and all contents, CloudFront distribution, and all related resources.

## File Structure

```
terraform/
├── main.tf                 # Main infrastructure configuration
├── variables.tf            # Input variables
├── outputs.tf             # Output values
├── terraform.tfvars.example # Example configuration
└── README.md              # This file
```

## Notes

- The CloudFront Function code is read from `../ab_test_function.js` (relative to terraform directory)
- CloudFront distribution uses Origin Access Control (OAC) for secure S3 access
- Cache policy is configured to forward `ab-test-group` cookie and `version` query string
- Distribution is configured with HTTPS redirect and IPv6 support

