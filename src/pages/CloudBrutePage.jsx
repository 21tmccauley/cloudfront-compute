import { useState } from 'react'
import Button from '../components/Button'
import { goToHome } from '../utils/navigation'

export default function CloudBrutePage() {
  const [domain, setDomain] = useState('example.com')
  const [keyword, setKeyword] = useState('dev')
  const [mode, setMode] = useState('storage')
  const [cloudProvider, setCloudProvider] = useState('all')
  const [copied, setCopied] = useState(false)

  const cloudProvidersList = [
    { value: 'all', label: 'All Providers' },
    { value: 'amazon', label: 'AWS (S3)' },
    { value: 'google', label: 'Google Cloud Storage' },
    { value: 'azure', label: 'Microsoft Azure Blob' },
    { value: 'digitalocean', label: 'DigitalOcean Spaces' },
    { value: 'alibaba', label: 'Alibaba Cloud OSS' },
    { value: 'vultr', label: 'Vultr Object Storage' },
    { value: 'linode', label: 'Linode Object Storage' },
  ]

  const getCommand = () => {
    const cmd = `./CloudBrute -d ${domain || 'example.com'} -k ${keyword || 'dev'} -m ${mode} -t 80 -T 10`
    const wordlist = mode === 'storage' ? '-w ./data/storage_small.txt' : '-w ./data/app_small.txt'
    const cloudFlag = cloudProvider !== 'all' ? `-c ${cloudProvider}` : ''
    return `${cmd} ${wordlist} ${cloudFlag}`.trim()
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(getCommand())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brutal-navy via-brutal-blue to-brutal-navy">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Header */}
          <div className="mb-12">
            <div className="bg-brutal-red border-4 border-black p-10 shadow-brutal-lg">
              <div className="text-sm font-bold mb-4 uppercase tracking-wider text-white">
                Penetration Testing & Security Research Tool
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
                CloudBrute
              </h1>
              <p className="text-2xl font-bold text-white mb-6">
                Cloud Infrastructure Enumeration & Discovery Tool
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">7</div>
                  <div className="text-sm font-bold text-white uppercase">Cloud Providers</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">2</div>
                  <div className="text-sm font-bold text-white uppercase">Scan Modes</div>
                </div>
                <div className="bg-black/30 border-2 border-white p-4">
                  <div className="text-3xl font-black text-white mb-1">100%</div>
                  <div className="text-sm font-bold text-white uppercase">Open Source</div>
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
              View AWS Infrastructure
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/terraform-security.html'}
            >
              Terraform Security Analysis
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                const element = document.getElementById('command-builder')
                element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              Try Command Builder ↓
            </Button>
          </div>

          {/* Key Features Section */}
          <div className="mb-12">
            <h2 className="text-4xl font-black text-white mb-6 uppercase text-center">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-brutal-yellow border-4 border-black p-6 shadow-brutal">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">Discovery</h3>
                <p className="text-black font-bold text-sm leading-relaxed">
                  Discovers S3 buckets, Azure blobs, GCP storage, and cloud applications across major providers.
                </p>
              </div>

              <div className="bg-brutal-sky border-4 border-black p-6 shadow-brutal">
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">Performance</h3>
                <p className="text-black font-bold text-sm leading-relaxed">
                  Multi-threaded scanning with configurable timeouts for fast, efficient enumeration.
                </p>
              </div>

              <div className="bg-brutal-orange-light border-4 border-black p-6 shadow-brutal">
                <div className="text-4xl mb-3">🔓</div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">Black-Box</h3>
                <p className="text-black font-bold text-sm leading-relaxed">
                  No authentication required - works entirely through public enumeration techniques.
                </p>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-brutal-teal border-4 border-black p-8 shadow-brutal mb-12">
            <h2 className="text-3xl font-black text-black mb-6 uppercase text-center">Use Cases</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-black/20 border-2 border-black p-4">
                <h3 className="text-lg font-black text-black mb-2 uppercase">Security Testing</h3>
                <ul className="text-black font-bold space-y-1 text-sm">
                  <li>✓ Penetration Testing</li>
                  <li>✓ Bug Bounty Hunting</li>
                  <li>✓ Red Team Exercises</li>
                </ul>
              </div>
              <div className="bg-black/20 border-2 border-black p-4">
                <h3 className="text-lg font-black text-black mb-2 uppercase">Assessment</h3>
                <ul className="text-black font-bold space-y-1 text-sm">
                  <li>✓ Security Assessments</li>
                  <li>✓ Cloud Infrastructure Audits</li>
                  <li>✓ Compliance Checking</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Demo Environment Info */}
          <div className="bg-brutal-cream border-4 border-black p-8 shadow-brutal mb-12">
            <div className="flex items-start gap-4 mb-4">
              <div className="text-4xl">🎯</div>
              <div className="flex-1">
                <h2 className="text-3xl font-black text-black mb-4 uppercase">Live Demo Environment</h2>
                <p className="text-black font-bold leading-relaxed mb-6 text-lg">
                  This demo includes <strong>intentionally discoverable AWS S3 buckets</strong> that you can scan with CloudBrute. 
                  The buckets use predictable naming patterns that CloudBrute can enumerate, perfect for demonstrating the tool's capabilities.
                </p>
                <div className="bg-brutal-gray border-2 border-black p-5">
                  <p className="text-sm font-bold text-black mb-3 uppercase">
                    📋 Get Demo Bucket Information:
                  </p>
                  <div className="space-y-2">
                    <code className="text-black font-mono text-xs block bg-brutal-yellow p-3 border-2 border-black">
                      terraform -chdir=terraform output cloudbrute_demo_buckets
                    </code>
                    <code className="text-black font-mono text-xs block bg-brutal-yellow p-3 border-2 border-black">
                      terraform -chdir=terraform output cloudbrute_scan_hints
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Command Builder Section */}
          <div id="command-builder" className="bg-brutal-cream border-4 border-black p-8 shadow-brutal-lg mb-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-black text-black mb-3 uppercase">Interactive Command Builder</h2>
              <p className="text-lg font-bold text-black">
                Build and test CloudBrute commands with custom parameters
              </p>
            </div>
            
            <div className="space-y-8 mb-8">
              <div className="bg-brutal-gray border-2 border-black p-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">1. Install CloudBrute</h3>
                <div className="bg-brutal-navy border-4 border-black p-4 mb-4">
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2">
                    git clone https://github.com/0xsha/CloudBrute
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2">
                    cd CloudBrute
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block">
                    go build -o CloudBrute main.go
                  </code>
                </div>
              </div>

              <div className="bg-brutal-gray border-2 border-black p-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">2. Scan for Discoverable Buckets</h3>
                <p className="text-black font-bold mb-4">
                  This demo environment includes intentionally discoverable S3 buckets. Use CloudBrute to find them:
                </p>
                <div className="bg-brutal-navy border-4 border-black p-4 mb-4">
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2">
                    # Replace YOUR_DOMAIN with your actual domain or bucket prefix
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2 break-all">
                    ./CloudBrute -d YOUR_DOMAIN -k dev -m storage -t 80 -T 10 -w ./data/storage_small.txt -c amazon
                  </code>
                </div>
                <p className="text-black font-bold text-sm bg-brutal-orange-light border-2 border-black p-3">
                  💡 <strong>Tip:</strong> Check the Terraform outputs for bucket names you can scan for. 
                  Use common prefixes like "dev-", "test-", "staging-", "prod-", etc.
                </p>
              </div>

              <div className="bg-brutal-yellow border-2 border-black p-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">3. Command Builder</h3>
                <p className="text-black font-bold mb-6 text-lg">Build your CloudBrute command with custom parameters:</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-black mb-2 uppercase">
                      Target Domain
                    </label>
                    <input
                      type="text"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="w-full px-4 py-3 border-4 border-black bg-brutal-cream text-black font-bold focus:outline-none focus:ring-4 focus:ring-brutal-orange"
                      placeholder="example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-black mb-2 uppercase">
                      Keyword
                    </label>
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      className="w-full px-4 py-3 border-4 border-black bg-brutal-cream text-black font-bold focus:outline-none focus:ring-4 focus:ring-brutal-orange"
                      placeholder="dev, test, prod, etc."
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-black mb-2 uppercase">
                        Scan Mode
                      </label>
                      <select
                        value={mode}
                        onChange={(e) => setMode(e.target.value)}
                        className="w-full px-4 py-3 border-4 border-black bg-brutal-cream text-black font-bold focus:outline-none focus:ring-4 focus:ring-brutal-orange"
                      >
                        <option value="storage">Storage (Buckets/Blobs)</option>
                        <option value="app">Application Enumeration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-black mb-2 uppercase">
                        Cloud Provider
                      </label>
                      <select
                        value={cloudProvider}
                        onChange={(e) => setCloudProvider(e.target.value)}
                        className="w-full px-4 py-3 border-4 border-black bg-brutal-cream text-black font-bold focus:outline-none focus:ring-4 focus:ring-brutal-orange"
                      >
                        {cloudProvidersList.map(provider => (
                          <option key={provider.value} value={provider.value}>
                            {provider.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Command Preview */}
                  <div className="bg-brutal-navy border-4 border-black p-5">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-bold text-brutal-orange-light uppercase">Generated Command</p>
                      <button
                        onClick={copyToClipboard}
                        className="bg-brutal-orange hover:bg-brutal-orange-light border-2 border-black px-4 py-2 text-black font-bold text-xs uppercase transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none shadow-brutal-sm"
                      >
                        {copied ? '✓ Copied!' : '📋 Copy'}
                      </button>
                    </div>
                    <code className="text-brutal-orange-light font-mono text-sm break-all block bg-black/30 p-3 border border-brutal-orange-light">
                      {getCommand()}
                    </code>
                  </div>
                </div>
              </div>

              <div className="bg-brutal-gray border-2 border-black p-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">4. Example Output</h3>
                <div className="bg-brutal-navy border-4 border-black p-4 mb-4">
                  <code className="text-brutal-orange-light font-mono text-sm block break-all">
                    ./CloudBrute -d example.com -k dev -m storage -t 80 -T 10 -w ./data/storage_small.txt -c amazon
                  </code>
                </div>
                <p className="text-black font-bold text-sm">
                  This will enumerate potential S3 bucket names like:
                </p>
                <ul className="text-black font-bold text-sm list-disc list-inside space-y-1 mt-2 bg-brutal-gray border-2 border-black p-3">
                  <li><code>dev-example.com.s3.amazonaws.com</code></li>
                  <li><code>dev-example-com.s3.amazonaws.com</code></li>
                  <li><code>example.com-dev.s3.amazonaws.com</code></li>
                  <li>...and many more variations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Details */}
          <div className="bg-brutal-cream border-4 border-black p-8 shadow-brutal mb-12">
            <h2 className="text-4xl font-black text-black mb-8 uppercase text-center">Technical Details</h2>
            <div className="space-y-6">
              <div className="bg-brutal-gray border-2 border-black p-6 mb-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">Installation</h3>
                <div className="bg-brutal-navy border-4 border-black p-4 mb-4">
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2">
                    git clone https://github.com/0xsha/CloudBrute
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2">
                    cd CloudBrute
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block">
                    go build -o CloudBrute main.go
                  </code>
                </div>
              </div>

              <div className="bg-brutal-gray border-2 border-black p-6 mb-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">Basic Usage</h3>
                <div className="bg-brutal-navy border-4 border-black p-4 mb-4">
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2">
                    # Scan for storage buckets
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block mb-2">
                    ./CloudBrute -d target.com -k keyword -m storage -t 80 -T 10 -w ./data/storage_small.txt
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block mt-4 mb-2">
                    # Scan specific cloud provider
                  </code>
                  <code className="text-brutal-orange-light font-mono text-sm block">
                    ./CloudBrute -d target.com -k keyword -m storage -c amazon -t 80 -T 10 -w ./data/storage_small.txt
                  </code>
                </div>
              </div>

              <div className="bg-brutal-gray border-2 border-black p-6 mb-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">Command Parameters</h3>
                <div className="bg-brutal-gray border-2 border-black p-4 space-y-2 text-sm font-bold text-black">
                  <p><code className="bg-brutal-orange-light px-2 py-1 border border-black">-d</code> Target domain</p>
                  <p><code className="bg-brutal-orange-light px-2 py-1 border border-black">-k</code> Keyword for enumeration</p>
                  <p><code className="bg-brutal-orange-light px-2 py-1 border border-black">-m</code> Mode: storage or app</p>
                  <p><code className="bg-brutal-orange-light px-2 py-1 border border-black">-t</code> Number of threads</p>
                  <p><code className="bg-brutal-orange-light px-2 py-1 border border-black">-T</code> Timeout per request (seconds)</p>
                  <p><code className="bg-brutal-orange-light px-2 py-1 border border-black">-w</code> Wordlist file path</p>
                  <p><code className="bg-brutal-orange-light px-2 py-1 border border-black">-c</code> Cloud provider (optional)</p>
                </div>
              </div>

              <div className="bg-brutal-gray border-2 border-black p-6">
                <h3 className="text-2xl font-black text-black mb-4 uppercase">Supported Cloud Providers</h3>
                <div className="grid md:grid-cols-3 gap-3 text-sm font-bold text-black">
                  {cloudProvidersList.slice(1).map(provider => (
                    <div key={provider.value} className="bg-brutal-gray border-2 border-black p-3">
                      • {provider.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Legal Notice */}
          <div className="bg-brutal-orange-light border-4 border-black p-6 mt-8 shadow-brutal-sm">
            <p className="text-sm font-bold text-black text-center">
              ⚠️ <strong>Legal Notice:</strong> CloudBrute should only be used on systems you own or have explicit written permission to test. Unauthorized access to computer systems is illegal and may result in criminal prosecution.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

