import { useState } from 'react'
import Button from '../components/Button'
import { goToHome } from '../utils/navigation'

export default function InfrastructurePage() {
  const [activeTab, setActiveTab] = useState('overview')

  const infrastructureComponents = [
    {
      name: 'Amazon S3',
      icon: '📦',
      description: 'Static website hosting with versioning enabled',
      features: [
        'Private bucket with public access blocked',
        'Versioning enabled for rollback capability',
        'Origin Access Control (OAC) integration',
        'Automated deployment via Terraform'
      ],
      code: `resource "aws_s3_bucket" "website" {
  bucket = var.bucket_name
  tags   = var.tags
}

resource "aws_s3_bucket_versioning" "website" {
  bucket = aws_s3_bucket.website.id
  versioning_configuration {
    status = "Enabled"
  }
}`
    },
    {
      name: 'CloudFront Distribution',
      icon: '🌐',
      description: 'Global CDN with edge locations worldwide',
      features: [
        'IPv6 enabled for modern connectivity',
        'HTTPS redirect for secure connections',
        'Custom cache policies for A/B testing',
        'Compression enabled for faster delivery',
        'Custom error pages (404 → index.html)'
      ],
      code: `resource "aws_cloudfront_distribution" "website" {
  enabled         = true
  is_ipv6_enabled = true
  default_root_object = "index.html"
  
  origin {
    domain_name              = aws_s3_bucket.website.bucket_regional_domain_name
    origin_access_control_id = aws_cloudfront_origin_access_control.website.id
  }
  
  default_cache_behavior {
    viewer_protocol_policy = "redirect-to-https"
    compress               = true
    cache_policy_id        = aws_cloudfront_cache_policy.ab_test.id
  }
}`
    },
    {
      name: 'CloudFront Functions',
      icon: '⚡',
      description: 'Edge computing for A/B test logic',
      features: [
        'Runs at CloudFront edge locations (< 1ms latency)',
        'Cookie-based user assignment persistence',
        'Query parameter override support',
        'Zero-cost execution (included in CloudFront)'
      ],
      code: `function handler(event) {
  const request = event.request;
  const cookies = request.cookies;
  const queryParams = request.querystring;
  
  // Check for manual override
  if (queryParams.version) {
    const version = queryParams.version.value;
    if (version === 'A' || version === 'B') {
      // Set cookie and redirect
      return {
        statusCode: 302,
        headers: { 'location': { 'value': '/' } },
        cookies: {
          'ab-test-group': {
            value: version,
            attributes: 'Path=/; Max-Age=31536000'
          }
        }
      };
    }
  }
  
  // Check existing cookie
  if (cookies['ab-test-group']) {
    const version = cookies['ab-test-group'].value;
    request.uri = version === 'A' ? '/versionA.html' : '/versionB.html';
    return request;
  }
  
  // Random assignment for new users
  const rand = Math.random();
  const newVersion = rand < 0.5 ? 'A' : 'B';
  // Set cookie and redirect...
}`
    },
    {
      name: 'Origin Access Control (OAC)',
      icon: '🔒',
      description: 'Secure S3 bucket access',
      features: [
        'S3 bucket remains private',
        'Only CloudFront can access bucket',
        'SigV4 signing for authentication',
        'No public S3 URLs exposed'
      ],
      code: `resource "aws_cloudfront_origin_access_control" "website" {
  name                              = "\${var.project_name}-oac"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}`
    },
    {
      name: 'Cache Policies',
      icon: '💾',
      description: 'Optimized caching for A/B testing',
      features: [
        'Cookie-based cache key (ab-test-group)',
        'Query string support (?version=A)',
        'Brotli and Gzip compression',
        'Configurable TTL settings'
      ],
      code: `resource "aws_cloudfront_cache_policy" "ab_test" {
  name        = "\${var.project_name}-ab-test-cache-policy"
  default_ttl = 86400
  max_ttl     = 31536000
  min_ttl     = 0
  
  parameters_in_cache_key_and_forwarded_to_origin {
    cookies_config {
      cookie_behavior = "whitelist"
      cookies {
        items = ["ab-test-group"]
      }
    }
    query_strings_config {
      query_string_behavior = "whitelist"
      query_strings {
        items = ["version"]
      }
    }
  }
}`
    },
    {
      name: 'Terraform Automation',
      icon: '🛠️',
      description: 'Infrastructure as Code',
      features: [
        'Single command deployment (terraform apply)',
        'Automated build and S3 sync',
        'Version controlled infrastructure',
        'Reproducible environments'
      ],
      code: `resource "null_resource" "deploy_website" {
  triggers = {
    ab_test_function = filemd5("\${path.module}/../ab_test_function.js")
    package_json     = filemd5("\${path.module}/../package.json")
  }
  
  provisioner "local-exec" {
    command = <<-EOT
      npm run build
      aws s3 sync dist/ s3://\${aws_s3_bucket.website.id} --delete
    EOT
  }
}`
    }
  ]

  const architectureFlow = [
    { step: 1, name: 'User Request', description: 'User visits website URL', icon: '👤' },
    { step: 2, name: 'CloudFront Edge', description: 'Request hits nearest edge location', icon: '🌍' },
    { step: 3, name: 'CloudFront Function', description: 'A/B test logic executes (< 1ms)', icon: '⚡' },
    { step: 4, name: 'Cache Check', description: 'Check for cached content', icon: '💾' },
    { step: 5, name: 'S3 Origin', description: 'Fetch from S3 if cache miss', icon: '📦' },
    { step: 6, name: 'Response', description: 'Content delivered to user', icon: '✅' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-brutal-navy via-brutal-blue to-brutal-navy">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Header */}
          <div className="mb-12">
            <div className="bg-brutal-red border-4 border-black p-10 shadow-brutal-lg">
              <div className="text-sm font-bold mb-4 uppercase tracking-wider text-white">
                AWS Infrastructure Showcase
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
                Cloud Architecture
              </h1>
              <p className="text-2xl font-bold text-white mb-6">
                Production-ready AWS infrastructure with CloudFront, S3, and Terraform
              </p>
              <div className="grid md:grid-cols-4 gap-4 mt-8">
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">6</div>
                  <div className="text-sm font-bold text-white uppercase">AWS Services</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">100%</div>
                  <div className="text-sm font-bold text-white uppercase">IaC</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">Global</div>
                  <div className="text-sm font-bold text-white uppercase">CDN</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">Edge</div>
                  <div className="text-sm font-bold text-white uppercase">Functions</div>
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
              onClick={() => window.location.href = '/cloudbrute.html'}
            >
              View CloudBrute Demo
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/terraform-security.html'}
            >
              Terraform Security Analysis
            </Button>
          </div>

          {/* Tabs */}
          <div className="mb-8 flex flex-wrap gap-2 border-b-4 border-black">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'overview'
                  ? 'bg-brutal-yellow text-black shadow-brutal-sm'
                  : 'bg-brutal-gray text-black hover:bg-brutal-cream'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'architecture'
                  ? 'bg-brutal-yellow text-black shadow-brutal-sm'
                  : 'bg-brutal-gray text-black hover:bg-brutal-cream'
              }`}
            >
              Architecture
            </button>
            <button
              onClick={() => setActiveTab('components')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'components'
                  ? 'bg-brutal-yellow text-black shadow-brutal-sm'
                  : 'bg-brutal-gray text-black hover:bg-brutal-cream'
              }`}
            >
              Components
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'code'
                  ? 'bg-brutal-yellow text-black shadow-brutal-sm'
                  : 'bg-brutal-gray text-black hover:bg-brutal-cream'
              }`}
            >
              Code
            </button>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">Infrastructure Overview</h2>
                <p className="text-lg font-bold text-black mb-6 leading-relaxed">
                  This project demonstrates a production-ready AWS infrastructure stack built with modern best practices. 
                  The architecture leverages CloudFront for global content delivery, S3 for static hosting, and CloudFront 
                  Functions for edge computing—all managed through Terraform Infrastructure as Code.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-brutal-yellow border-4 border-black p-6">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase">Key Features</h3>
                    <ul className="space-y-2 text-black font-bold">
                      <li>✓ Global CDN with 200+ edge locations</li>
                      <li>✓ Edge computing with CloudFront Functions</li>
                      <li>✓ Secure S3 access via Origin Access Control</li>
                      <li>✓ Automated deployment pipeline</li>
                      <li>✓ Infrastructure as Code with Terraform</li>
                      <li>✓ Versioning and rollback capability</li>
                    </ul>
                  </div>
                  
                  <div className="bg-brutal-sky border-4 border-black p-6">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase">Benefits</h3>
                    <ul className="space-y-2 text-black font-bold">
                      <li>✓ Low latency worldwide</li>
                      <li>✓ High availability & reliability</li>
                      <li>✓ Cost-effective static hosting</li>
                      <li>✓ Scalable to millions of users</li>
                      <li>✓ Security best practices</li>
                      <li>✓ Easy maintenance & updates</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-brutal-teal border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase text-center">Technology Stack</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-black/20 border-2 border-black p-6 text-center">
                    <div className="text-5xl mb-4">☁️</div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">AWS Services</h3>
                    <p className="text-sm font-bold text-black">
                      CloudFront, S3, IAM, CloudFront Functions
                    </p>
                  </div>
                  <div className="bg-black/20 border-2 border-black p-6 text-center">
                    <div className="text-5xl mb-4">🛠️</div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">Infrastructure</h3>
                    <p className="text-sm font-bold text-black">
                      Terraform, AWS CLI, Git
                    </p>
                  </div>
                  <div className="bg-black/20 border-2 border-black p-6 text-center">
                    <div className="text-5xl mb-4">⚛️</div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">Frontend</h3>
                    <p className="text-sm font-bold text-black">
                      React, Vite, Tailwind CSS
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Architecture Tab */}
          {activeTab === 'architecture' && (
            <div className="space-y-8">
              <div className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-8 uppercase text-center">Request Flow</h2>
                
                <div className="space-y-4">
                  {architectureFlow.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-16 h-16 bg-brutal-orange border-4 border-black flex items-center justify-center text-3xl font-black text-black shadow-brutal-sm">
                        {item.icon}
                      </div>
                      <div className="flex-1 bg-brutal-gray border-4 border-black p-6">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="bg-brutal-yellow border-2 border-black px-3 py-1 text-sm font-black text-black">
                            STEP {item.step}
                          </span>
                          <h3 className="text-2xl font-black text-black uppercase">{item.name}</h3>
                        </div>
                        <p className="text-black font-bold">{item.description}</p>
                      </div>
                      {index < architectureFlow.length - 1 && (
                        <div className="flex-shrink-0 text-4xl font-black text-white">↓</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brutal-yellow border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase text-center">Architecture Diagram</h2>
                <div className="bg-white border-4 border-black p-8">
                  <div className="space-y-6">
                    {/* User */}
                    <div className="text-center">
                      <div className="inline-block bg-brutal-sky border-4 border-black p-6 shadow-brutal-sm">
                        <div className="text-4xl mb-2">👤</div>
                        <div className="font-black text-black uppercase">User</div>
                      </div>
                    </div>
                    
                    {/* Arrow */}
                    <div className="text-center text-4xl font-black text-white">↓</div>
                    
                    {/* CloudFront */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-brutal-orange-light border-4 border-black p-6 shadow-brutal-sm text-center">
                        <div className="text-4xl mb-2">🌍</div>
                        <div className="font-black text-black uppercase mb-2">CloudFront Edge</div>
                        <div className="text-sm font-bold text-black">200+ locations</div>
                      </div>
                      <div className="bg-brutal-teal border-4 border-black p-6 shadow-brutal-sm text-center">
                        <div className="text-4xl mb-2">⚡</div>
                        <div className="font-black text-black uppercase mb-2">CloudFront Function</div>
                        <div className="text-sm font-bold text-black">A/B test logic</div>
                      </div>
                    </div>
                    
                    {/* Arrow */}
                    <div className="text-center text-4xl font-black text-white">↓</div>
                    
                    {/* S3 */}
                    <div className="text-center">
                      <div className="inline-block bg-brutal-cream border-4 border-black p-6 shadow-brutal-sm">
                        <div className="text-4xl mb-2">📦</div>
                        <div className="font-black text-black uppercase mb-2">Amazon S3</div>
                        <div className="text-sm font-bold text-black">Static files</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Components Tab */}
          {activeTab === 'components' && (
            <div className="space-y-8">
              {infrastructureComponents.map((component, index) => (
                <div key={index} className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="text-6xl flex-shrink-0">{component.icon}</div>
                    <div className="flex-1">
                      <h2 className="text-4xl font-black text-black mb-3 uppercase">{component.name}</h2>
                      <p className="text-lg font-bold text-black mb-4">{component.description}</p>
                      <div className="grid md:grid-cols-2 gap-3">
                        {component.features.map((feature, idx) => (
                          <div key={idx} className="bg-brutal-gray border-2 border-black p-3">
                            <p className="text-black font-bold text-sm">✓ {feature}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Code Tab */}
          {activeTab === 'code' && (
            <div className="space-y-8">
              {infrastructureComponents.map((component, index) => (
                <div key={index} className="bg-brutal-cream border-4 border-black p-8 shadow-brutal">
                  <h2 className="text-4xl font-black text-black mb-6 uppercase">
                    {component.icon} {component.name}
                  </h2>
                  <div className="bg-brutal-navy border-4 border-black p-6 overflow-x-auto">
                    <pre className="text-brutal-orange-light font-mono text-sm">
                      <code>{component.code}</code>
                    </pre>
                  </div>
                  <div className="mt-4 bg-brutal-gray border-2 border-black p-4">
                    <p className="text-sm font-bold text-black">
                      📁 View full Terraform code: <code className="bg-brutal-yellow px-2 py-1 border border-black">terraform/main.tf</code>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Call to Action */}
          <div className="mt-12 bg-brutal-orange-light border-4 border-black p-8 shadow-brutal">
            <div className="text-center">
              <h2 className="text-4xl font-black text-black mb-4 uppercase">Explore the Code</h2>
              <p className="text-lg font-bold text-black mb-6">
                All infrastructure code is available in the <code className="bg-brutal-yellow px-2 py-1 border-2 border-black">terraform/</code> directory
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-brutal-gray border-2 border-black p-4">
                  <code className="text-black font-mono text-sm font-bold">
                    terraform/main.tf
                  </code>
                </div>
                <div className="bg-brutal-gray border-2 border-black p-4">
                  <code className="text-black font-mono text-sm font-bold">
                    ab_test_function.js
                  </code>
                </div>
                <div className="bg-brutal-gray border-2 border-black p-4">
                  <code className="text-black font-mono text-sm font-bold">
                    terraform/variables.tf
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

