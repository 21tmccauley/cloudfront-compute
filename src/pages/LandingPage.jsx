import Button from '../components/Button'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-blue-400 to-purple-600">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Header */}
          <div className="mb-12">
            <div className="bg-yellow-400 border-4 border-black p-10 shadow-brutal-lg text-center">
              <div className="text-sm font-bold mb-4 uppercase tracking-wider text-black">
                CloudFront Edge Computing & AWS Infrastructure
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-black mb-6 leading-tight">
                CloudFront
                <br />
                <span className="text-5xl md:text-7xl">Compute Demo</span>
              </h1>
              <p className="text-2xl font-bold text-black mb-6 max-w-3xl mx-auto">
                A static site demonstrating edge computing, infrastructure design, and cloud security
              </p>
            </div>
          </div>

          {/* Three Main Sections */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Edge Computing Section */}
            <div className="bg-white border-4 border-black p-8 shadow-brutal">
              <div className="text-5xl mb-4 text-center">⚡</div>
              <h2 className="text-3xl font-black text-black mb-4 uppercase text-center">
                Edge Computing
              </h2>
              <p className="text-black font-bold mb-6 leading-relaxed text-center">
                See how CloudFront Functions enable A/B testing on a static site with no backend. 
                All logic runs at the edge in &lt; 1ms.
              </p>
              <div className="space-y-3">
                <Button
                  variant="primary"
                  onClick={() => window.location.href = '/edge-computing.html'}
                  className="w-full"
                >
                  Learn About Edge Computing
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => window.location.href = '/?version=A'}
                  className="w-full"
                >
                  Force Version A
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => window.location.href = '/?version=B'}
                  className="w-full"
                >
                  Force Version B
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => window.location.href = '/'}
                  className="w-full"
                >
                  Try Automatic Assignment
                </Button>
              </div>
              <div className="mt-6 bg-purple-50 border-2 border-black p-4">
                <p className="text-xs font-bold text-black text-center">
                  <strong>For:</strong> Cloud Architecture class presentation
                </p>
              </div>
            </div>

            {/* Infrastructure Section */}
            <div className="bg-white border-4 border-black p-8 shadow-brutal">
              <div className="text-5xl mb-4 text-center">🏗️</div>
              <h2 className="text-3xl font-black text-black mb-4 uppercase text-center">
                Infrastructure
              </h2>
              <p className="text-black font-bold mb-6 leading-relaxed text-center">
                Explore the AWS infrastructure architecture: CloudFront, S3, Terraform, 
                and Infrastructure as Code best practices.
              </p>
              <div className="space-y-3">
                <Button
                  variant="primary"
                  onClick={() => window.location.href = '/infrastructure.html'}
                  className="w-full"
                >
                  View Infrastructure
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => window.location.href = '/terraform-security.html'}
                  className="w-full"
                >
                  Terraform Security
                </Button>
              </div>
              <div className="mt-6 bg-blue-50 border-2 border-black p-4">
                <p className="text-xs font-bold text-black text-center">
                  <strong>For:</strong> Cloud Architecture class presentation
                </p>
              </div>
            </div>

            {/* Security Section */}
            <div className="bg-white border-4 border-black p-8 shadow-brutal">
              <div className="text-5xl mb-4 text-center">🔒</div>
              <h2 className="text-3xl font-black text-black mb-4 uppercase text-center">
                Security
              </h2>
              <p className="text-black font-bold mb-6 leading-relaxed text-center">
                Learn about CloudBrute, cloud enumeration attacks, and how to protect 
                your infrastructure from security vulnerabilities.
              </p>
              <div className="space-y-3">
                <Button
                  variant="primary"
                  onClick={() => window.location.href = '/cloudbrute.html'}
                  className="w-full"
                >
                  CloudBrute Demo
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => window.location.href = '/terraform-security.html'}
                  className="w-full"
                >
                  Security Analysis
                </Button>
              </div>
              <div className="mt-6 bg-red-50 border-2 border-black p-4">
                <p className="text-xs font-bold text-black text-center">
                  <strong>For:</strong> Penetration Testing class presentation
                </p>
              </div>
            </div>
          </div>

          {/* Key Features Banner */}
          <div className="bg-white border-4 border-black p-8 shadow-brutal mb-12">
            <h2 className="text-3xl font-black text-black mb-6 uppercase text-center">
              Key Features
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-purple-100 border-2 border-black p-6 text-center">
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="text-xl font-black text-black mb-2 uppercase">Edge Computing</h3>
                <p className="text-black font-bold text-sm">
                  CloudFront Functions run at 200+ edge locations with &lt; 1ms latency
                </p>
              </div>
              <div className="bg-blue-100 border-2 border-black p-6 text-center">
                <div className="text-4xl mb-3">📦</div>
                <h3 className="text-xl font-black text-black mb-2 uppercase">Static Site</h3>
                <p className="text-black font-bold text-sm">
                  Fully static site on S3 with no backend servers required
                </p>
              </div>
              <div className="bg-green-100 border-2 border-black p-6 text-center">
                <div className="text-4xl mb-3">🛠️</div>
                <h3 className="text-xl font-black text-black mb-2 uppercase">Infrastructure as Code</h3>
                <p className="text-black font-bold text-sm">
                  Complete Terraform automation for reproducible deployments
                </p>
              </div>
            </div>
          </div>

          {/* Educational Purpose */}
          <div className="bg-yellow-100 border-4 border-black p-8 shadow-brutal">
            <h2 className="text-3xl font-black text-black mb-4 uppercase text-center">
              Educational Purpose
            </h2>
            <p className="text-lg font-bold text-black mb-6 leading-relaxed text-center max-w-3xl mx-auto">
              This project serves as an educational tool demonstrating:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white border-2 border-black p-4">
                <h3 className="text-lg font-black text-black mb-2 uppercase">Edge Computing</h3>
                <p className="text-black font-bold text-sm">
                  How CloudFront Functions enable dynamic behavior on static sites
                </p>
              </div>
              <div className="bg-white border-2 border-black p-4">
                <h3 className="text-lg font-black text-black mb-2 uppercase">Infrastructure Design</h3>
                <p className="text-black font-bold text-sm">
                  AWS architecture patterns and Infrastructure as Code with Terraform
                </p>
              </div>
              <div className="bg-white border-2 border-black p-4">
                <h3 className="text-lg font-black text-black mb-2 uppercase">Cloud Security</h3>
                <p className="text-black font-bold text-sm">
                  Penetration testing tools and how to protect cloud infrastructure
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

