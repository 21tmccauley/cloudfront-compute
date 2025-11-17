import PageLayout from '../components/PageLayout'
import Button from '../components/Button'

export default function VersionBPage() {
  const clearCookie = () => {
    // Clear the A/B test cookie
    document.cookie = 'ab-test-group=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT'
    // Redirect to homepage to get reassigned
    window.location.href = '/'
  }

  return (
    <PageLayout>
      {/* Hero Section - Version B styling (pink/orange theme) */}
      <div className="mb-12">
        <div className="bg-vibrant-pink border-4 border-black p-10 shadow-brutal-lg">
          <div className="text-sm font-bold mb-4 uppercase tracking-wider text-white">
            Version B - CloudFront Edge Routing
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
            You're Viewing
            <br />
            <span className="text-5xl md:text-7xl">Version B</span>
          </h1>
          <p className="text-2xl font-bold text-white mb-6">
            This page was served from S3 based on CloudFront edge computing logic
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="bg-white/20 border-2 border-white p-4">
              <div className="text-3xl font-black text-white mb-1">B</div>
              <div className="text-sm font-bold text-white uppercase">Version</div>
            </div>
            <div className="bg-white/20 border-2 border-white p-4">
              <div className="text-3xl font-black text-white mb-1">⚡</div>
              <div className="text-sm font-bold text-white uppercase">Edge Compute</div>
            </div>
            <div className="bg-white/20 border-2 border-white p-4">
              <div className="text-3xl font-black text-white mb-1">📦</div>
              <div className="text-sm font-bold text-white uppercase">S3 Bucket</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="bg-vibrant-orange-light border-4 border-black p-8 shadow-brutal mb-8">
        <h2 className="text-4xl font-black text-black mb-6 uppercase">Version B Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-black p-6">
            <h3 className="text-2xl font-black text-black mb-4 uppercase">Edge Computing</h3>
            <p className="text-black font-bold leading-relaxed">
              This page was routed to you by a CloudFront Function running at the edge location nearest to you. 
              The decision was made in less than 1ms, before any content was fetched from S3.
            </p>
          </div>
          <div className="bg-white border-2 border-black p-6">
            <h3 className="text-2xl font-black text-black mb-4 uppercase">Cookie Persistence</h3>
            <p className="text-black font-bold leading-relaxed">
              Your browser has a cookie that tells CloudFront to always serve you Version B. 
              This ensures consistency across visits and accurate A/B test results.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-vibrant-yellow-light border-4 border-black p-8 shadow-brutal mb-8">
        <h2 className="text-4xl font-black text-black mb-6 uppercase text-center">Try the Demo</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-black p-6 text-center">
            <h3 className="text-xl font-black text-black mb-4 uppercase">Learn How It Works</h3>
            <p className="text-black font-bold mb-6 text-sm">
              Understand the CloudFront edge computing architecture and A/B testing logic
            </p>
            <Button
              variant="primary"
              onClick={() => window.location.href = '/edge-computing.html'}
              className="w-full"
            >
              View Explanation →
            </Button>
          </div>
          <div className="bg-white border-2 border-black p-6 text-center">
            <h3 className="text-xl font-black text-black mb-4 uppercase">Clear Cookie & Reassign</h3>
            <p className="text-black font-bold mb-6 text-sm">
              Clear your A/B test cookie to get randomly assigned to Version A or B again
            </p>
            <Button
              variant="secondary"
              onClick={clearCookie}
              className="w-full"
            >
              Clear Cookie & Reassign
            </Button>
          </div>
        </div>
      </div>

      {/* Technical Details */}
      <div className="bg-white border-4 border-black p-8 shadow-brutal">
        <h2 className="text-4xl font-black text-black mb-6 uppercase">How You Got Here</h2>
        <div className="space-y-4">
          <div className="bg-vibrant-pink-light border-2 border-black p-4">
            <div className="flex items-start gap-3">
              <span className="bg-vibrant-yellow border-2 border-black px-3 py-1 font-black text-black">1</span>
              <div>
                <h3 className="text-lg font-black text-black mb-2 uppercase">Request to Homepage</h3>
                <p className="text-black font-bold text-sm">
                  You visited the homepage (/) which triggered the CloudFront Function
                </p>
              </div>
            </div>
          </div>
          <div className="bg-vibrant-pink-light border-2 border-black p-4">
            <div className="flex items-start gap-3">
              <span className="bg-vibrant-yellow border-2 border-black px-3 py-1 font-black text-black">2</span>
              <div>
                <h3 className="text-lg font-black text-black mb-2 uppercase">Cookie Check</h3>
                <p className="text-black font-bold text-sm">
                  CloudFront Function checked for an existing 'ab-test-group' cookie
                </p>
              </div>
            </div>
          </div>
          <div className="bg-vibrant-pink-light border-2 border-black p-4">
            <div className="flex items-start gap-3">
              <span className="bg-vibrant-yellow border-2 border-black px-3 py-1 font-black text-black">3</span>
              <div>
                <h3 className="text-lg font-black text-black mb-2 uppercase">URI Rewrite</h3>
                <p className="text-black font-bold text-sm">
                  The function rewrote the request URI from '/' to '/versionB.html' based on your cookie
                </p>
              </div>
            </div>
          </div>
          <div className="bg-vibrant-pink-light border-2 border-black p-4">
            <div className="flex items-start gap-3">
              <span className="bg-vibrant-yellow border-2 border-black px-3 py-1 font-black text-black">4</span>
              <div>
                <h3 className="text-lg font-black text-black mb-2 uppercase">S3 Content Served</h3>
                <p className="text-black font-bold text-sm">
                  CloudFront served this static HTML file from the S3 bucket
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

