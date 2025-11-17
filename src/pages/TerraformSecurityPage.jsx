import { useState } from 'react'
import Button from '../components/Button'
import { goToHome } from '../utils/navigation'

export default function TerraformSecurityPage() {
  const [activeTab, setActiveTab] = useState('how-it-works')

  const terraformResources = [
    {
      name: 'S3 Bucket Configuration',
      icon: '📦',
      description: 'Private bucket with versioning enabled',
      code: `resource "aws_s3_bucket" "website" {
  bucket = var.bucket_name
  tags   = var.tags
}

# Block all public access
resource "aws_s3_bucket_public_access_block" "website" {
  bucket = aws_s3_bucket.website.id
  
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# Enable versioning for rollback
resource "aws_s3_bucket_versioning" "website" {
  bucket = aws_s3_bucket.website.id
  versioning_configuration {
    status = "Enabled"
  }
}`,
      explanation: 'The main S3 bucket is configured as private with all public access blocked. This ensures only CloudFront can access the content through Origin Access Control (OAC). Versioning allows rollback if needed.'
    },
    {
      name: 'Origin Access Control (OAC)',
      icon: '🔒',
      description: 'Secure connection between CloudFront and S3',
      code: `resource "aws_cloudfront_origin_access_control" "website" {
  name                              = "\${var.project_name}-oac"
  description                       = "OAC for \${var.project_name} S3 bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}`,
      explanation: 'OAC ensures that only CloudFront can access the S3 bucket. Requests are signed with SigV4, and the S3 bucket policy validates the CloudFront ARN before allowing access. This prevents direct S3 bucket access.'
    },
    {
      name: 'CloudFront Distribution',
      icon: '🌐',
      description: 'Global CDN with secure origins',
      code: `resource "aws_cloudfront_distribution" "website" {
  enabled         = true
  is_ipv6_enabled = true
  default_root_object = "index.html"
  
  origin {
    domain_name              = aws_s3_bucket.website.bucket_regional_domain_name
    origin_id                = "S3-\${aws_s3_bucket.website.bucket}"
    origin_access_control_id = aws_cloudfront_origin_access_control.website.id
  }
  
  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "S3-\${aws_s3_bucket.website.bucket}"
    viewer_protocol_policy = "redirect-to-https"
  }
}`,
      explanation: 'CloudFront serves as a global CDN with 200+ edge locations. It only allows GET, HEAD, and OPTIONS methods, and enforces HTTPS. The distribution uses OAC to securely access the private S3 bucket.'
    },
    {
      name: 'CloudBrute Demo Buckets',
      icon: '🎯',
      description: 'Predictable naming patterns for demonstration',
      code: `# Demo buckets with predictable names
locals {
  cloudbrute_bucket_names = {
    for k, v in var.cloudbrute_demo_buckets : k => "\${v.prefix}-\${var.bucket_name}"
  }
}

resource "aws_s3_bucket" "cloudbrute_demo" {
  for_each = var.cloudbrute_demo_buckets
  bucket   = local.cloudbrute_bucket_names[each.key]
  # ... creates: dev-bucketname, test-bucketname, staging-bucketname
}

# Some are intentionally public for demo
resource "aws_s3_bucket_public_access_block" "cloudbrute_demo_public" {
  for_each = { 
    for k, v in aws_s3_bucket.cloudbrute_demo : k => v 
    if try(var.cloudbrute_demo_buckets[k].public, false) 
  }
  
  block_public_acls       = false  # ⚠️ Intentionally public for demo
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}`,
      explanation: 'These demo buckets use predictable naming patterns (prefix + main bucket name). CloudBrute can enumerate these by trying common prefixes like "dev-", "test-", "staging-" combined with domain/bucket name patterns. Some are intentionally public to demonstrate the security risk.'
    },
    {
      name: 'S3 Bucket Policy',
      icon: '📋',
      description: 'IAM policy allowing CloudFront access',
      code: `data "aws_iam_policy_document" "s3_policy" {
  statement {
    sid    = "AllowCloudFrontServicePrincipal"
    effect = "Allow"
    
    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }
    
    actions = ["s3:GetObject"]
    resources = ["\${aws_s3_bucket.website.arn}/*"]
    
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
}`,
      explanation: 'The bucket policy uses a condition to ensure only requests from the specific CloudFront distribution ARN can access the bucket. This adds an extra layer of security beyond OAC.'
    }
  ]

  const whyCloudBruteWorks = [
    {
      issue: 'Predictable Naming Patterns',
      description: 'Bucket names follow patterns like `dev-{name}`, `test-{name}`, `staging-{name}`',
      example: 'If main bucket is "myapp-prod", CloudBrute can discover "dev-myapp-prod", "test-myapp-prod"',
      code: `# Terraform creates buckets with predictable names:
dev-{bucket_name}     → dev-myapp-prod
test-{bucket_name}    → test-myapp-prod  
staging-{bucket_name} → staging-myapp-prod

# CloudBrute enumeration:
cloudbrute -d myapp-prod -k dev -m storage -c amazon
cloudbrute -d myapp-prod -k test -m storage -c amazon`
    },
    {
      issue: 'Public Access Enabled',
      description: 'Demo buckets intentionally allow public read access',
      example: 'Public buckets return HTTP 200 instead of 403, making them discoverable',
      code: `# Vulnerable configuration:
resource "aws_s3_bucket_public_access_block" "cloudbrute_demo_public" {
  block_public_acls       = false  # ❌ Allows public ACLs
  block_public_policy     = false  # ❌ Allows public policies
  restrict_public_buckets = false  # ❌ Allows public access
}

# Public bucket policy:
{
  "Effect": "Allow",
  "Principal": "*",           # ❌ Anyone can access
  "Action": "s3:GetObject",
  "Resource": "arn:aws:s3:::dev-bucket/*"
}`
    },
    {
      issue: 'Enumeration-Friendly Patterns',
      description: 'Common prefixes and suffixes make brute-force enumeration easier',
      example: 'Attackers try combinations like: {env}-{company}, {company}-{env}, {env}.{company}',
      code: `# Common enumeration patterns CloudBrute uses:
Keywords:  dev, test, staging, prod, qa, demo, backup
Prefixes:  dev-, test-, staging-, prod-, qa-
Suffixes:  -dev, -test, -staging, -prod
Combos:    company-dev, company-test, dev-company, test-company

# CloudBrute wordlist (storage_small.txt):
dev
test  
staging
prod
qa
backup
demo
...`
    },
    {
      issue: 'No Rate Limiting',
      description: 'AWS S3 API doesn\'t block enumeration attempts',
      example: 'CloudBrute can make hundreds of requests per second without being blocked',
      code: `# CloudBrute can enumerate aggressively:
cloudbrute -d target-domain -k dev -m storage -t 50 -T 10
# -t 50 = 50 concurrent threads
# -T 10 = 10 second timeout
# = Can test 500+ bucket names per second`
    }
  ]

  const securityImprovements = [
    {
      title: 'Random/Unique Bucket Names',
      icon: '🎲',
      description: 'Use random suffixes or UUIDs to make enumeration impossible',
      implementation: `# ❌ BAD: Predictable
bucket = "dev-myapp-prod"

# ✅ GOOD: Random
bucket = "myapp-prod-a7f3b2c9"
bucket = "myapp-prod-\${random_id.bucket.hex}"
bucket = "myapp-\${uuid()}-prod"

# Terraform example:
resource "random_id" "bucket_suffix" {
  byte_length = 4
}

resource "aws_s3_bucket" "website" {
  bucket = "\${var.bucket_name}-\${random_id.bucket_suffix.hex}"
}`,
      benefits: [
        'Makes brute-force enumeration impractical',
        'Each environment gets unique bucket name',
        'Cannot be guessed from domain or company name'
      ]
    },
    {
      title: 'Keep All Buckets Private',
      icon: '🔒',
      description: 'Never allow public access, even for demo/test buckets',
      implementation: `# ✅ Secure configuration:
resource "aws_s3_bucket_public_access_block" "website" {
  bucket = aws_s3_bucket.website.id
  
  block_public_acls       = true  # ✅ Always true
  block_public_policy     = true  # ✅ Always true
  ignore_public_acls      = true  # ✅ Always true
  restrict_public_buckets = true  # ✅ Always true
}

# Use CloudFront OAC instead of public buckets
# Even for static websites, serve through CloudFront`
,
      benefits: [
        'Prevents unauthorized access',
        'Requires CloudFront (which you control)',
        'Enables access logging and monitoring'
      ]
    },
    {
      title: 'IP Allowlist (If Needed)',
      icon: '🌍',
      description: 'Restrict S3 access to specific IP ranges',
      implementation: `# Bucket policy with IP restriction
data "aws_iam_policy_document" "s3_policy" {
  statement {
    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }
    actions = ["s3:GetObject"]
    resources = ["\${aws_s3_bucket.website.arn}/*"]
    
    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.website.arn]
    }
    
    # ✅ Additional IP restriction (if needed)
    condition {
      test     = "IpAddress"
      variable = "aws:SourceIp"
      values   = ["203.0.113.0/24"]  # Your office IP range
    }
  }
}`,
      benefits: [
        'Restricts access to known IP ranges',
        'Useful for internal-only buckets',
        'Adds defense-in-depth layer'
      ]
    },
    {
      title: 'CloudFront WAF Rules',
      icon: '🛡️',
      description: 'Add Web Application Firewall to block enumeration attempts',
      implementation: `# WAF Rule: Rate limiting
resource "aws_wafv2_web_acl" "cloudfront_waf" {
  name  = "cloudfront-waf"
  scope = "CLOUDFRONT"
  
  default_action {
    allow {}
  }
  
  rule {
    name     = "RateLimitRule"
    priority = 1
    
    statement {
      rate_based_statement {
        limit              = 2000
        aggregate_key_type = "IP"
      }
    }
    
    action {
      block {}
    }
    
    visibility_config {
      cloudwatch_metrics_enabled = true
      sampled_requests_enabled   = true
    }
  }
}

# Attach to CloudFront
resource "aws_cloudfront_distribution" "website" {
  # ... other config ...
  
  web_acl_id = aws_wafv2_web_acl.cloudfront_waf.arn
}`,
      benefits: [
        'Blocks excessive requests from single IP',
        'Prevents brute-force enumeration',
        'Logs suspicious activity to CloudWatch'
      ]
    },
    {
      title: 'CloudTrail & S3 Access Logging',
      icon: '📊',
      description: 'Monitor all S3 access attempts for unauthorized activity',
      implementation: `# Enable S3 server access logging
resource "aws_s3_bucket" "access_logs" {
  bucket = "\${var.bucket_name}-access-logs"
}

resource "aws_s3_bucket_logging" "website" {
  bucket = aws_s3_bucket.website.id
  
  target_bucket = aws_s3_bucket.access_logs.id
  target_prefix = "access-logs/"
}

# Enable CloudTrail for API auditing
resource "aws_cloudtrail" "s3_trail" {
  name           = "s3-access-trail"
  s3_bucket_name = aws_s3_bucket.cloudtrail_logs.id
  
  event_selector {
    read_write_type                 = "All"
    include_management_events       = true
    
    data_resource {
      type   = "AWS::S3::Object"
      values = ["\${aws_s3_bucket.website.arn}/*"]
    }
  }
}`,
      benefits: [
        'Detects enumeration attempts',
        'Audit trail for compliance',
        'Can trigger CloudWatch alarms'
      ]
    },
    {
      title: 'Bucket Naming Conventions',
      icon: '📝',
      description: 'Use non-obvious, environment-agnostic naming',
      implementation: `# ❌ BAD: Environment in name
dev-bucket-name
test-bucket-name
staging-bucket-name

# ✅ GOOD: Non-obvious names
bucket-name-a1
bucket-name-b2
bucket-name-c3

# ✅ BETTER: UUID-based
bucket-name-550e8400-e29b-41d4-a716-446655440000

# ✅ BEST: Random suffix with Terraform
resource "random_uuid" "bucket" {}

resource "aws_s3_bucket" "website" {
  bucket = "\${var.project_name}-\${substr(random_uuid.bucket.result, 0, 8)}"
}`,
      benefits: [
        'No indication of environment or purpose',
        'Cannot be enumerated via common patterns',
        'Reduces information disclosure'
      ]
    },
    {
      title: 'VPC Endpoints (Private Access)',
      icon: '🏠',
      description: 'Use VPC endpoints for private-only S3 access',
      implementation: `# VPC Gateway Endpoint for S3
resource "aws_vpc_endpoint" "s3" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.\${var.aws_region}.s3"
  vpc_endpoint_type = "Gateway"
  
  route_table_ids = [aws_route_table.private.id]
  
  policy = jsonencode({
    Statement = [{
      Effect = "Allow"
      Principal = "*"
      Action = "s3:GetObject"
      Resource = "\${aws_s3_bucket.website.arn}/*"
      
      Condition = {
        StringEquals = {
          "aws:SourceVpc" = aws_vpc.main.id
        }
      }
    }]
  })
}`,
      benefits: [
        'S3 accessible only from within VPC',
        'No internet exposure',
        'Additional network isolation'
      ]
    },
    {
      title: 'AWS Config Rules',
      icon: '✅',
      description: 'Automated compliance checking for S3 bucket security',
      implementation: `# Enable AWS Config
resource "aws_config_configuration_recorder" "main" {
  name     = "s3-bucket-config-recorder"
  role_arn = aws_iam_role.config.arn
  
  recording_group {
    all_supported                 = true
    include_global_resource_types = true
  }
}

# Managed rule: Check for public S3 buckets
resource "aws_config_config_rule" "s3_bucket_public_read_prohibited" {
  name = "s3-bucket-public-read-prohibited"
  
  source {
    owner             = "AWS"
    source_identifier = "S3_BUCKET_PUBLIC_READ_PROHIBITED"
  }
  
  depends_on = [aws_config_configuration_recorder.main]
}`,
      benefits: [
        'Automatically detects misconfigurations',
        'Continuous compliance monitoring',
        'Alert on policy violations'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-brutal-navy via-brutal-blue to-brutal-navy">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Header */}
          <div className="mb-12">
            <div className="bg-brutal-red border-4 border-black p-10 shadow-brutal-lg">
              <div className="text-sm font-bold mb-4 uppercase tracking-wider text-white">
                Terraform Security Analysis
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
                How It Works & How to Protect
              </h1>
              <p className="text-2xl font-bold text-white mb-6">
                Understanding Terraform infrastructure and CloudBrute enumeration risks
              </p>
              <div className="grid md:grid-cols-4 gap-4 mt-8">
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">IaC</div>
                  <div className="text-sm font-bold text-white uppercase">Infrastructure as Code</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">🔍</div>
                  <div className="text-sm font-bold text-white uppercase">Enumeration</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">🛡️</div>
                  <div className="text-sm font-bold text-white uppercase">Security</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">✅</div>
                  <div className="text-sm font-bold text-white uppercase">Best Practices</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="mb-8 flex flex-wrap gap-4">
            <Button
              variant="secondary"
              onClick={goToHome}
            >
              ← Back to Home
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/edge-computing.html'}
            >
              Edge Computing Demo
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/infrastructure.html'}
            >
              View Infrastructure
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/cloudbrute.html'}
            >
              View CloudBrute Demo
            </Button>
          </div>

          {/* Tabs */}
          <div className="mb-8 flex flex-wrap gap-2 border-b-4 border-black">
            <button
              onClick={() => setActiveTab('how-it-works')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'how-it-works'
                  ? 'bg-brutal-yellow text-black shadow-brutal-sm'
                  : 'bg-brutal-gray text-black hover:bg-brutal-cream'
              }`}
            >
              How Terraform Works
            </button>
            <button
              onClick={() => setActiveTab('why-cloudbrute')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'why-cloudbrute'
                  ? 'bg-brutal-yellow text-black shadow-brutal-sm'
                  : 'bg-brutal-gray text-black hover:bg-brutal-cream'
              }`}
            >
              Why CloudBrute Works
            </button>
            <button
              onClick={() => setActiveTab('protection')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'protection'
                  ? 'bg-brutal-yellow text-black shadow-brutal-sm'
                  : 'bg-brutal-gray text-black hover:bg-brutal-cream'
              }`}
            >
              How to Protect
            </button>
          </div>

          {/* How Terraform Works Tab */}
          {activeTab === 'how-it-works' && (
            <div className="space-y-8">
              <div className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">Infrastructure as Code Overview</h2>
                <p className="text-lg font-bold text-black mb-6 leading-relaxed">
                  Terraform is an Infrastructure as Code (IaC) tool that allows you to define, provision, and manage 
                  AWS resources using declarative configuration files. Instead of manually creating resources in the 
                  AWS Console, Terraform reads your <code className="bg-brutal-yellow px-2 py-1 border border-black">.tf</code> files 
                  and creates, updates, or destroys resources to match your desired state.
                </p>
                
                <div className="bg-brutal-yellow border-4 border-black p-6 mb-6">
                  <h3 className="text-2xl font-black text-black mb-4 uppercase">Key Terraform Concepts</h3>
                  <ul className="space-y-2 text-black font-bold">
                    <li>✓ <strong>Resources</strong>: AWS services (S3 buckets, CloudFront, etc.)</li>
                    <li>✓ <strong>Variables</strong>: Input parameters for customization</li>
                    <li>✓ <strong>Data Sources</strong>: Read existing AWS resources</li>
                    <li>✓ <strong>Outputs</strong>: Values to return after deployment</li>
                    <li>✓ <strong>State</strong>: Tracks what resources exist (terraform.tfstate)</li>
                  </ul>
                </div>

                <div className="bg-brutal-sky border-4 border-black p-6">
                  <h3 className="text-2xl font-black text-black mb-4 uppercase">Workflow</h3>
                  <div className="space-y-3 text-black font-bold">
                    <div className="flex items-center gap-3">
                      <span className="bg-black text-white px-3 py-1 font-black">1</span>
                      <span><code className="bg-brutal-yellow px-2 py-1 border border-black">terraform init</code> - Download providers</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="bg-black text-white px-3 py-1 font-black">2</span>
                      <span><code className="bg-brutal-yellow px-2 py-1 border border-black">terraform plan</code> - Preview changes</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="bg-black text-white px-3 py-1 font-black">3</span>
                      <span><code className="bg-brutal-yellow px-2 py-1 border border-black">terraform apply</code> - Create resources</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="bg-black text-white px-3 py-1 font-black">4</span>
                      <span><code className="bg-brutal-yellow px-2 py-1 border border-black">terraform destroy</code> - Remove resources</span>
                    </div>
                  </div>
                </div>
              </div>

              {terraformResources.map((resource, index) => (
                <div key={index} className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="text-6xl flex-shrink-0">{resource.icon}</div>
                    <div className="flex-1">
                      <h2 className="text-4xl font-black text-black mb-3 uppercase">{resource.name}</h2>
                      <p className="text-lg font-bold text-black mb-4">{resource.description}</p>
                      <div className="bg-brutal-gray border-2 border-black p-4 mb-4">
                        <p className="text-black font-bold text-sm">{resource.explanation}</p>
                      </div>
                      <div className="bg-brutal-navy border-4 border-black p-6 overflow-x-auto">
                        <pre className="text-brutal-orange-light font-mono text-sm">
                          <code>{resource.code}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Why CloudBrute Works Tab */}
          {activeTab === 'why-cloudbrute' && (
            <div className="space-y-8">
              <div className="bg-brutal-red border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-white mb-6 uppercase">Why CloudBrute Can Discover These Buckets</h2>
                <p className="text-lg font-bold text-white mb-6 leading-relaxed">
                  CloudBrute is a penetration testing tool that enumerates cloud storage resources (like S3 buckets) 
                  by trying common naming patterns. The demo infrastructure intentionally creates vulnerabilities that 
                  CloudBrute can discover, but these same patterns exist in many production environments.
                </p>
              </div>

              {whyCloudBruteWorks.map((item, index) => (
                <div key={index} className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-brutal-red text-white px-4 py-2 border-4 border-black font-black text-xl">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-black text-black mb-3 uppercase">{item.issue}</h2>
                      <p className="text-lg font-bold text-black mb-4">{item.description}</p>
                      <div className="bg-brutal-yellow border-2 border-black p-4 mb-4">
                        <p className="text-black font-bold text-sm">
                          <strong>Example:</strong> {item.example}
                        </p>
                      </div>
                      <div className="bg-brutal-navy border-4 border-black p-6 overflow-x-auto">
                        <pre className="text-brutal-orange-light font-mono text-sm">
                          <code>{item.code}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-brutal-orange-light border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase text-center">The Enumeration Process</h2>
                <div className="space-y-4">
                  {[
                    { step: 1, title: 'Gather Intelligence', desc: 'Extract company/domain name from public sources' },
                    { step: 2, title: 'Generate Combinations', desc: 'Combine domain with common keywords (dev, test, staging)' },
                    { step: 3, title: 'Test Bucket Names', desc: 'Make HTTP requests to {keyword}-{domain}.s3.amazonaws.com' },
                    { step: 4, title: 'Identify Valid Buckets', desc: 'Public buckets return 200 OK; private return 403' },
                    { step: 5, title: 'Access Content', desc: 'List and download files from discovered public buckets' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="bg-black text-white px-6 py-3 border-4 border-black font-black text-xl min-w-[60px] text-center">
                        {item.step}
                      </div>
                      <div className="flex-1 bg-brutal-gray border-4 border-black p-4">
                        <h3 className="text-xl font-black text-black uppercase mb-1">{item.title}</h3>
                        <p className="text-black font-bold">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* How to Protect Tab */}
          {activeTab === 'protection' && (
            <div className="space-y-8">
              <div className="bg-brutal-teal border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">Security Best Practices</h2>
                <p className="text-lg font-bold text-black mb-6 leading-relaxed">
                  Here are concrete steps you can take to protect your S3 buckets from enumeration attacks like CloudBrute. 
                  Many of these can be implemented directly in your Terraform code.
                </p>
              </div>

              {securityImprovements.map((improvement, index) => (
                <div key={index} className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="text-6xl flex-shrink-0">{improvement.icon}</div>
                    <div className="flex-1">
                      <h2 className="text-4xl font-black text-black mb-3 uppercase">{improvement.title}</h2>
                      <p className="text-lg font-bold text-black mb-4">{improvement.description}</p>
                      
                      <div className="bg-brutal-gray border-2 border-black p-4 mb-4">
                        <h3 className="text-xl font-black text-black mb-3 uppercase">Benefits:</h3>
                        <ul className="space-y-2">
                          {improvement.benefits.map((benefit, idx) => (
                            <li key={idx} className="text-black font-bold flex items-start gap-2">
                              <span className="text-brutal-teal font-black">✓</span>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-brutal-navy border-4 border-black p-6 overflow-x-auto">
                        <pre className="text-brutal-orange-light font-mono text-sm">
                          <code>{improvement.implementation}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-brutal-yellow border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase text-center">Security Checklist</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    '✅ Use random/unpredictable bucket names',
                    '✅ Block all public access on all buckets',
                    '✅ Use CloudFront OAC instead of public buckets',
                    '✅ Implement CloudFront WAF rate limiting',
                    '✅ Enable S3 access logging',
                    '✅ Use CloudTrail for API auditing',
                    '✅ Apply least-privilege IAM policies',
                    '✅ Use AWS Config for compliance monitoring',
                    '✅ Regular security audits and penetration testing',
                    '✅ Monitor CloudWatch for suspicious activity',
                    '✅ Implement alerting for unauthorized access',
                    '✅ Review bucket policies regularly'
                  ].map((item, idx) => (
                    <div key={idx} className="bg-black text-white border-4 border-black p-3 font-bold">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Call to Action */}
          <div className="mt-12 bg-brutal-orange-light border-4 border-black p-8 shadow-brutal">
            <div className="text-center">
              <h2 className="text-4xl font-black text-black mb-4 uppercase">Explore the Terraform Code</h2>
              <p className="text-lg font-bold text-black mb-6">
                Review the actual Terraform configuration files to see how these concepts are implemented
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-brutal-gray border-2 border-black p-4">
                  <code className="text-black font-mono text-sm font-bold">
                    terraform/main.tf
                  </code>
                </div>
                <div className="bg-brutal-gray border-2 border-black p-4">
                  <code className="text-black font-mono text-sm font-bold">
                    terraform/variables.tf
                  </code>
                </div>
                <div className="bg-brutal-gray border-2 border-black p-4">
                  <code className="text-black font-mono text-sm font-bold">
                    terraform/outputs.tf
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

