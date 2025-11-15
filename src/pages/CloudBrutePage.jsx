import { useState } from 'react'
import Button from '../components/Button'

export default function CloudBrutePage() {
  const [domain, setDomain] = useState('example.com')
  const [keyword, setKeyword] = useState('dev')
  const [mode, setMode] = useState('storage')
  const [cloudProvider, setCloudProvider] = useState('all')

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="bg-red-600 border-4 border-black p-8 shadow-brutal-lg">
              <div className="text-sm font-bold mb-4 uppercase tracking-wider text-white">
                Penetration Testing Tool
              </div>
              <h1 className="text-6xl md:text-7xl font-black text-white mb-4 leading-tight">
                CloudBrute
              </h1>
              <p className="text-xl font-bold text-white">
                Cloud Infrastructure Enumeration & Discovery Tool
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="mb-8">
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/'}
              className="mr-4"
            >
              ← Back to A/B Test Demo
            </Button>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-yellow-400 border-4 border-black p-6 shadow-brutal">
              <h2 className="text-2xl font-black text-black mb-4 uppercase">What is CloudBrute?</h2>
              <p className="text-black font-bold leading-relaxed mb-4">
                CloudBrute is a powerful open-source tool for discovering cloud infrastructure across major providers including AWS, GCP, Azure, DigitalOcean, and more.
              </p>
              <ul className="text-black font-bold space-y-2 text-sm">
                <li>• Discovers S3 buckets, Azure blobs, GCP storage</li>
                <li>• Enumerates subdomains and applications</li>
                <li>• Black-box scanning (no authentication required)</li>
                <li>• Multi-threaded for fast results</li>
              </ul>
            </div>

            <div className="bg-blue-400 border-4 border-black p-6 shadow-brutal">
              <h2 className="text-2xl font-black text-black mb-4 uppercase">Use Cases</h2>
              <ul className="text-black font-bold space-y-2">
                <li>• Penetration Testing</li>
                <li>• Bug Bounty Hunting</li>
                <li>• Red Team Exercises</li>
                <li>• Security Assessments</li>
                <li>• Cloud Infrastructure Audits</li>
              </ul>
            </div>
          </div>

          {/* Demo Environment Info */}
          <div className="bg-green-400 border-4 border-black p-6 shadow-brutal mb-8">
            <h2 className="text-2xl font-black text-black mb-4 uppercase">Demo Environment</h2>
            <p className="text-black font-bold leading-relaxed mb-4">
              This demo includes intentionally discoverable AWS S3 buckets that you can scan with CloudBrute. 
              The buckets use predictable naming patterns that CloudBrute can enumerate.
            </p>
            <div className="bg-gray-100 border-2 border-black p-4 mt-4">
              <p className="text-sm font-bold text-black mb-2">
                <strong>After deploying:</strong> Check Terraform outputs for bucket names and scan hints:
              </p>
              <code className="text-black font-mono text-xs block bg-white p-2 border border-black mb-2">
                terraform -chdir=terraform output cloudbrute_demo_buckets
              </code>
              <code className="text-black font-mono text-xs block bg-white p-2 border border-black">
                terraform -chdir=terraform output cloudbrute_scan_hints
              </code>
            </div>
          </div>

          {/* Real Usage Instructions */}
          <div className="bg-white border-4 border-black p-8 shadow-brutal-lg mb-8">
            <h2 className="text-3xl font-black text-black mb-6 uppercase">Running CloudBrute Against This Demo</h2>
            
            <div className="space-y-6 mb-6">
              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">1. Install CloudBrute</h3>
                <div className="bg-gray-900 border-4 border-black p-4 mb-4">
                  <code className="text-green-400 font-mono text-sm block mb-2">
                    git clone https://github.com/0xsha/CloudBrute
                  </code>
                  <code className="text-green-400 font-mono text-sm block mb-2">
                    cd CloudBrute
                  </code>
                  <code className="text-green-400 font-mono text-sm block">
                    go build -o CloudBrute main.go
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">2. Scan for Discoverable Buckets</h3>
                <p className="text-black font-bold mb-4">
                  This demo environment includes intentionally discoverable S3 buckets. Use CloudBrute to find them:
                </p>
                <div className="bg-gray-900 border-4 border-black p-4 mb-4">
                  <code className="text-green-400 font-mono text-sm block mb-2">
                    # Replace YOUR_DOMAIN with your actual domain or bucket prefix
                  </code>
                  <code className="text-green-400 font-mono text-sm block mb-2 break-all">
                    ./CloudBrute -d YOUR_DOMAIN -k dev -m storage -t 80 -T 10 -w ./data/storage_small.txt -c amazon
                  </code>
                </div>
                <p className="text-black font-bold text-sm bg-yellow-100 border-2 border-yellow-600 p-3">
                  💡 <strong>Tip:</strong> Check the Terraform outputs for bucket names you can scan for. 
                  Use common prefixes like "dev-", "test-", "staging-", "prod-", etc.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">3. Command Builder</h3>
                <p className="text-black font-bold mb-4">Build your CloudBrute command with custom parameters:</p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-black mb-2 uppercase">
                      Target Domain
                    </label>
                    <input
                      type="text"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="w-full px-4 py-3 border-4 border-black bg-white text-black font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400"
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
                      className="w-full px-4 py-3 border-4 border-black bg-white text-black font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400"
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
                        className="w-full px-4 py-3 border-4 border-black bg-white text-black font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400"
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
                        className="w-full px-4 py-3 border-4 border-black bg-white text-black font-bold focus:outline-none focus:ring-4 focus:ring-yellow-400"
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
                  <div className="bg-gray-900 border-4 border-black p-4">
                    <p className="text-xs font-bold text-yellow-400 mb-2 uppercase">Generated Command</p>
                    <code className="text-green-400 font-mono text-sm break-all">
                      {getCommand()}
                    </code>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">4. Example Command</h3>
                <div className="bg-gray-900 border-4 border-black p-4 mb-4">
                  <code className="text-green-400 font-mono text-sm block break-all">
                    ./CloudBrute -d example.com -k dev -m storage -t 80 -T 10 -w ./data/storage_small.txt -c amazon
                  </code>
                </div>
                <p className="text-black font-bold text-sm">
                  This will enumerate potential S3 bucket names like:
                </p>
                <ul className="text-black font-bold text-sm list-disc list-inside space-y-1 mt-2 bg-gray-100 border-2 border-black p-3">
                  <li><code>dev-example.com.s3.amazonaws.com</code></li>
                  <li><code>dev-example-com.s3.amazonaws.com</code></li>
                  <li><code>example.com-dev.s3.amazonaws.com</code></li>
                  <li>...and many more variations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Documentation */}
          <div className="bg-white border-4 border-black p-8 shadow-brutal">
            <h2 className="text-3xl font-black text-black mb-6 uppercase">How It Works</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">1. Installation</h3>
                <div className="bg-gray-900 border-4 border-black p-4 mb-4">
                  <code className="text-green-400 font-mono text-sm block mb-2">
                    git clone https://github.com/0xsha/CloudBrute
                  </code>
                  <code className="text-green-400 font-mono text-sm block mb-2">
                    cd CloudBrute
                  </code>
                  <code className="text-green-400 font-mono text-sm block">
                    go build -o CloudBrute main.go
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">2. Basic Usage</h3>
                <div className="bg-gray-900 border-4 border-black p-4 mb-4">
                  <code className="text-green-400 font-mono text-sm block mb-2">
                    # Scan for storage buckets
                  </code>
                  <code className="text-green-400 font-mono text-sm block mb-2">
                    ./CloudBrute -d target.com -k keyword -m storage -t 80 -T 10 -w ./data/storage_small.txt
                  </code>
                  <code className="text-green-400 font-mono text-sm block mt-4 mb-2">
                    # Scan specific cloud provider
                  </code>
                  <code className="text-green-400 font-mono text-sm block">
                    ./CloudBrute -d target.com -k keyword -m storage -c amazon -t 80 -T 10 -w ./data/storage_small.txt
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">3. Parameters</h3>
                <div className="bg-gray-100 border-2 border-black p-4 space-y-2 text-sm font-bold text-black">
                  <p><code className="bg-yellow-300 px-2 py-1 border border-black">-d</code> Target domain</p>
                  <p><code className="bg-yellow-300 px-2 py-1 border border-black">-k</code> Keyword for enumeration</p>
                  <p><code className="bg-yellow-300 px-2 py-1 border border-black">-m</code> Mode: storage or app</p>
                  <p><code className="bg-yellow-300 px-2 py-1 border border-black">-t</code> Number of threads</p>
                  <p><code className="bg-yellow-300 px-2 py-1 border border-black">-T</code> Timeout per request (seconds)</p>
                  <p><code className="bg-yellow-300 px-2 py-1 border border-black">-w</code> Wordlist file path</p>
                  <p><code className="bg-yellow-300 px-2 py-1 border border-black">-c</code> Cloud provider (optional)</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-black text-black mb-3 uppercase">4. Supported Providers</h3>
                <div className="grid md:grid-cols-3 gap-3 text-sm font-bold text-black">
                  {cloudProvidersList.slice(1).map(provider => (
                    <div key={provider.value} className="bg-gray-100 border-2 border-black p-3">
                      • {provider.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Legal Notice */}
          <div className="bg-yellow-100 border-4 border-yellow-600 p-6 mt-8 shadow-brutal-sm">
            <p className="text-sm font-bold text-black text-center">
              ⚠️ <strong>Legal Notice:</strong> CloudBrute should only be used on systems you own or have explicit written permission to test. Unauthorized access to computer systems is illegal and may result in criminal prosecution.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

