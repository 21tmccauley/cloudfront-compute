import { useState } from 'react'
import Button from '../components/Button'
import PageLayout from '../components/PageLayout'

export default function EdgeComputingPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const cloudfrontFunctionCode = `/*
 * CloudFront Function for A/B Testing - Edge Computing Demo
 * Runs at CloudFront edge locations (< 1ms latency)
 * 
 * Logic:
 * 1. Query param ?version=A/B - set cookie and redirect (demonstrates edge computing)
 * 2. Existing cookie - rewrite URI to versionA.html or versionB.html (cookie persistence)
 * 3. No cookie, no query param - serve hub page (index.html) by default
 */

function handler(event) {
    const request = event.request;
    const cookies = request.cookies;
    const queryParams = request.querystring;

    // Only apply this logic to the homepage
    if (request.uri === '/' || request.uri === '/index.html') {
        // Priority 1: Manual override via query parameter
        if (queryParams.version) {
            const version = queryParams.version.value;
            if (version === 'A' || version === 'B' || version === 'control') {
                // Set cookie and redirect - demonstrates edge computing in action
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

        // Priority 2: Check for existing cookie
        if (cookies['ab-test-group']) {
            const version = cookies['ab-test-group'].value;
            if (version === 'A') {
                request.uri = '/versionA.html';
            } else if (version === 'B') {
                request.uri = '/versionB.html';
            } else if (version === 'control') {
                request.uri = '/index.html';
            }
            // Rewrite request - edge computing modifies request before serving
            return request;
        }

        // Priority 3: Default behavior - serve hub page
        // No cookie, no query param = show hub page for new visitors
        request.uri = '/index.html';
        return request;
    }
    
    return request;
}`

  const requestFlow = [
    { step: 1, title: 'User Request', description: 'User visits homepage (/)', icon: '👤' },
    { step: 2, title: 'CloudFront Edge', description: 'Request hits nearest edge location (200+ locations worldwide)', icon: '🌍' },
    { step: 3, title: 'CloudFront Function', description: 'A/B test logic executes at the edge (< 1ms latency)', icon: '⚡' },
    { step: 4, title: 'Static Files', description: 'Returns static HTML file (versionA.html or versionB.html)', icon: '📄' },
    { step: 5, title: 'User Receives Content', description: 'Static site delivered with no backend involved', icon: '✅' }
  ]

  return (
    <PageLayout>
          {/* Hero Header */}
          <div className="mb-12">
            <div className="bg-vibrant-yellow border-4 border-black p-10 shadow-brutal-lg">
              <div className="text-sm font-bold mb-4 uppercase tracking-wider text-black">
                CloudFront Edge Computing Demonstration
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-black mb-6 leading-tight">
                Edge Computing
                <br />
                <span className="text-5xl md:text-7xl">A/B Testing</span>
              </h1>
              <p className="text-2xl font-bold text-black mb-6">
                Static Site + Edge Logic = No Backend Required
              </p>
              <div className="grid md:grid-cols-4 gap-4 mt-8">
                <div className="bg-black/30 border-2 border-black p-4">
                  <div className="text-3xl font-black text-black mb-1">&lt;1ms</div>
                  <div className="text-sm font-bold text-black uppercase">Edge Latency</div>
                </div>
                <div className="bg-black/30 border-2 border-black p-4">
                  <div className="text-3xl font-black text-black mb-1">0</div>
                  <div className="text-sm font-bold text-black uppercase">Backend Servers</div>
                </div>
                <div className="bg-black/30 border-2 border-black p-4">
                  <div className="text-3xl font-black text-black mb-1">100%</div>
                  <div className="text-sm font-bold text-black uppercase">Static Files</div>
                </div>
                <div className="bg-black/30 border-2 border-black p-4">
                  <div className="text-3xl font-black text-black mb-1">200+</div>
                  <div className="text-sm font-bold text-black uppercase">Edge Locations</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="mb-8 flex flex-wrap gap-4">
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/?version=A'}
            >
              Try Version A
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/?version=B'}
            >
              Try Version B
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                document.cookie = 'ab-test-group=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT'
                window.location.href = '/'
              }}
            >
              Clear Cookie & Reassign
            </Button>
          </div>

          {/* Key Concept Banner */}
          <div className="bg-vibrant-blue border-4 border-black p-8 mb-12 shadow-brutal">
            <div className="flex items-start gap-4">
              <div className="text-5xl">💡</div>
              <div className="flex-1">
                <h2 className="text-3xl font-black text-white mb-4 uppercase">Key Concept</h2>
                <p className="text-xl font-bold text-white leading-relaxed mb-4">
                  This entire website is a <strong>static site</strong> hosted on S3 with <strong>no backend servers</strong>. 
                  All the dynamic A/B testing behavior comes from <strong>CloudFront Functions</strong> running at the edge.
                </p>
                <p className="text-lg font-bold text-white leading-relaxed">
                  The logic that decides which version (A or B) to show runs in <strong>&lt; 1ms</strong> at CloudFront edge locations 
                  worldwide, before any content is even fetched from S3.
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-8 flex flex-wrap gap-2 border-b-4 border-black">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'overview'
                  ? 'bg-vibrant-yellow text-black shadow-brutal-sm'
                  : 'bg-white text-black hover:bg-vibrant-cyan-light'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('how-it-works')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'how-it-works'
                  ? 'bg-vibrant-yellow text-black shadow-brutal-sm'
                  : 'bg-white text-black hover:bg-vibrant-cyan-light'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'code'
                  ? 'bg-vibrant-yellow text-black shadow-brutal-sm'
                  : 'bg-white text-black hover:bg-vibrant-cyan-light'
              }`}
            >
              CloudFront Function Code
            </button>
            <button
              onClick={() => setActiveTab('try-it')}
              className={`px-6 py-3 font-black uppercase border-4 border-b-0 border-black transition-all ${
                activeTab === 'try-it'
                  ? 'bg-vibrant-yellow text-black shadow-brutal-sm'
                  : 'bg-white text-black hover:bg-vibrant-cyan-light'
              }`}
            >
              Try It Yourself
            </button>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">What is Edge Computing?</h2>
                <p className="text-lg font-bold text-black mb-6 leading-relaxed">
                  Edge computing means running code as close as possible to the end user, at the "edge" of the network. 
                  CloudFront has 200+ edge locations worldwide, and CloudFront Functions let you run JavaScript code 
                  at any of these locations with sub-millisecond latency.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-vibrant-cyan-light border-4 border-black p-6">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase">Traditional Approach</h3>
                    <ul className="space-y-2 text-black font-bold">
                      <li>✗ Requires backend server</li>
                      <li>✗ Higher latency (server → user)</li>
                      <li>✗ More infrastructure to manage</li>
                      <li>✗ Higher costs</li>
                    </ul>
                  </div>
                  
                  <div className="bg-vibrant-turquoise-light border-4 border-black p-6">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase">Edge Computing Approach</h3>
                    <ul className="space-y-2 text-black font-bold">
                      <li>✓ No backend server needed</li>
                      <li>✓ Ultra-low latency (&lt; 1ms)</li>
                      <li>✓ Fully managed by AWS</li>
                      <li>✓ Included in CloudFront (free)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">This Static Site Architecture</h2>
                <div className="space-y-6">
                  <div className="bg-vibrant-cyan-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">Static Files on S3</h3>
                    <p className="text-black font-bold leading-relaxed">
                      All HTML, CSS, and JavaScript files are static files hosted on Amazon S3. 
                      There's no server-side code, no databases, and no backend APIs.
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-cyan-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">CloudFront CDN</h3>
                    <p className="text-black font-bold leading-relaxed">
                      CloudFront serves these static files from edge locations worldwide, 
                      providing fast global content delivery.
                    </p>
                  </div>
                  
                  <div className="bg-yellow-100 border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">CloudFront Functions (Edge Logic)</h3>
                    <p className="text-black font-bold leading-relaxed">
                      A CloudFront Function runs before serving any content. This function checks cookies, 
                      query parameters, and makes decisions about which version to serve—all at the edge 
                      without touching any backend infrastructure.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">Benefits of This Approach</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-vibrant-pink-light border-2 border-black p-6">
                    <div className="text-4xl mb-3">⚡</div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">Ultra-Fast</h3>
                    <p className="text-black font-bold text-sm">
                      Logic runs in &lt; 1ms at the edge, no round-trip to a server
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-turquoise-light border-2 border-black p-6">
                    <div className="text-4xl mb-3">💰</div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">Cost-Effective</h3>
                    <p className="text-black font-bold text-sm">
                      No backend servers to run or manage, CloudFront Functions are free
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-pink-light border-2 border-black p-6">
                    <div className="text-4xl mb-3">🌍</div>
                    <h3 className="text-xl font-black text-black mb-2 uppercase">Global Scale</h3>
                    <p className="text-black font-bold text-sm">
                      Works at all 200+ CloudFront edge locations automatically
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* How It Works Tab */}
          {activeTab === 'how-it-works' && (
            <div className="space-y-8">
              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-8 uppercase text-center">Request Flow</h2>
                
                <div className="space-y-4">
                  {requestFlow.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-20 h-20 bg-vibrant-pink border-4 border-black flex items-center justify-center text-4xl font-black text-white shadow-brutal-sm">
                        {item.icon}
                      </div>
                      <div className="flex-1 bg-vibrant-cyan-light border-4 border-black p-6">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="bg-vibrant-yellow border-2 border-black px-4 py-1 text-sm font-black text-black">
                            STEP {item.step}
                          </span>
                          <h3 className="text-2xl font-black text-black uppercase">{item.title}</h3>
                        </div>
                        <p className="text-black font-bold text-lg">{item.description}</p>
                      </div>
                      {index < requestFlow.length - 1 && (
                        <div className="flex-shrink-0 text-5xl font-black text-white">↓</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">A/B Test Logic Flow</h2>
                <div className="bg-vibrant-cyan-light border-2 border-black p-6 mb-6">
                  <p className="text-black font-bold mb-4 text-lg">
                    When a user visits the homepage (/), the CloudFront Function executes with this priority:
                  </p>
                  <ol className="space-y-4 text-black font-bold">
                    <li className="flex items-start gap-3">
                      <span className="bg-vibrant-yellow border-2 border-black px-3 py-1 font-black min-w-[40px] text-center">1</span>
                      <div>
                        <strong>Manual Override:</strong> If URL has <code className="bg-white px-2 py-1 border border-black">?version=A</code> or <code className="bg-white px-2 py-1 border border-black">?version=B</code>, 
                        the function sets a cookie with that version and redirects. This demonstrates edge computing in action.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-vibrant-yellow border-2 border-black px-3 py-1 font-black min-w-[40px] text-center">2</span>
                      <div>
                        <strong>Existing Cookie:</strong> If user has an <code className="bg-white px-2 py-1 border border-black">ab-test-group</code> cookie, 
                        the function rewrites the request URI to <code className="bg-white px-2 py-1 border border-black">/versionA.html</code> or <code className="bg-white px-2 py-1 border border-black">/versionB.html</code>. 
                        This ensures consistency across visits and demonstrates cookie persistence.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-vibrant-yellow border-2 border-black px-3 py-1 font-black min-w-[40px] text-center">3</span>
                      <div>
                        <strong>Default Behavior:</strong> If no cookie and no query parameter, the function serves the hub page (<code className="bg-white px-2 py-1 border border-black">index.html</code>). 
                        This allows new visitors to see the site's purposes, and lets presenters control when to demonstrate A/B testing.
                      </div>
                    </li>
                  </ol>
                </div>
                
                <div className="bg-vibrant-turquoise-light border-2 border-black p-6">
                  <h3 className="text-xl font-black text-black mb-3 uppercase">Cookie Persistence</h3>
                  <p className="text-black font-bold leading-relaxed">
                    Once assigned, the user's version choice is stored in a cookie (<code className="bg-white px-2 py-1 border border-black">ab-test-group</code>) 
                    that lasts for 1 year. This ensures they see the same version on every visit, which is crucial for 
                    accurate A/B test results.
                  </p>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase text-center">Architecture Diagram</h2>
                <div className="bg-vibrant-cyan-light border-4 border-black p-8">
                  <div className="space-y-6">
                    {/* User */}
                    <div className="text-center">
                      <div className="inline-block bg-vibrant-pink border-4 border-black p-6 shadow-brutal-sm">
                        <div className="text-4xl mb-2">👤</div>
                        <div className="font-black text-black uppercase">User</div>
                        <div className="text-sm font-bold text-black">Visits /</div>
                      </div>
                    </div>
                    
                    <div className="text-center text-4xl font-black text-black">↓</div>
                    
                    {/* CloudFront Edge */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-vibrant-cyan border-4 border-black p-6 shadow-brutal-sm text-center">
                        <div className="text-4xl mb-2">🌍</div>
                        <div className="font-black text-black uppercase mb-2">CloudFront Edge</div>
                        <div className="text-sm font-bold text-black">200+ locations</div>
                      </div>
                      <div className="bg-vibrant-yellow border-4 border-black p-6 shadow-brutal-sm text-center">
                        <div className="text-4xl mb-2">⚡</div>
                        <div className="font-black text-black uppercase mb-2">CloudFront Function</div>
                        <div className="text-sm font-bold text-black">&lt; 1ms execution</div>
                        <div className="text-xs font-bold text-black mt-2">A/B test logic</div>
                      </div>
                    </div>
                    
                    <div className="text-center text-4xl font-black text-black">↓</div>
                    
                    {/* S3 */}
                    <div className="text-center">
                      <div className="inline-block bg-vibrant-turquoise border-4 border-black p-6 shadow-brutal-sm">
                        <div className="text-4xl mb-2">📦</div>
                        <div className="font-black text-black uppercase mb-2">Amazon S3</div>
                        <div className="text-sm font-bold text-black">Static files</div>
                        <div className="text-xs font-bold text-black mt-2">versionA.html or versionB.html</div>
                      </div>
                    </div>
                    
                    <div className="text-center text-4xl font-black text-black">↓</div>
                    
                    {/* Response */}
                    <div className="text-center">
                      <div className="inline-block bg-vibrant-pink border-4 border-black p-6 shadow-brutal-sm">
                        <div className="text-4xl mb-2">✅</div>
                        <div className="font-black text-black uppercase">Static HTML Delivered</div>
                        <div className="text-sm font-bold text-black">No backend involved</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Code Tab */}
          {activeTab === 'code' && (
            <div className="space-y-8">
              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">CloudFront Function Code</h2>
                <p className="text-lg font-bold text-black mb-6 leading-relaxed">
                  This is the actual JavaScript code that runs at CloudFront edge locations. 
                  It's deployed as a CloudFront Function and executes on every request to the homepage.
                </p>
                
                <div className="bg-gray-900 border-4 border-black p-6 overflow-x-auto">
                  <pre className="text-green-400 font-mono text-sm leading-relaxed">
                    <code>{cloudfrontFunctionCode}</code>
                  </pre>
                </div>
                
                <div className="bg-yellow-100 border-2 border-black p-6 mt-6">
                  <h3 className="text-xl font-black text-black mb-3 uppercase">Code Location</h3>
                  <p className="text-black font-bold">
                    This code is in <code className="bg-white px-2 py-1 border border-black">ab_test_function.js</code> 
                    and deployed to CloudFront via Terraform. The function is attached to the CloudFront distribution's 
                    viewer request event.
                  </p>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">Code Explanation</h2>
                <div className="space-y-6">
                  <div className="bg-vibrant-cyan-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">1. Check Query Parameters</h3>
                    <p className="text-black font-bold leading-relaxed">
                      If the URL has <code className="bg-white px-2 py-1 border border-black">?version=A</code> or <code className="bg-white px-2 py-1 border border-black">?version=B</code>, 
                      it sets a cookie with that version and redirects back to homepage. This allows manual testing.
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-turquoise-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">2. Check Existing Cookie</h3>
                    <p className="text-black font-bold leading-relaxed">
                      If the user already has an <code className="bg-white px-2 py-1 border border-black">ab-test-group</code> cookie, 
                      it reads the value and rewrites the request URI to either <code className="bg-white px-2 py-1 border border-black">/versionA.html</code> 
                      or <code className="bg-white px-2 py-1 border border-black">/versionB.html</code>. This ensures consistency across visits.
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-pink-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">3. Random Assignment</h3>
                    <p className="text-black font-bold leading-relaxed">
                      If there's no cookie and no query parameter, it randomly assigns A or B (50/50 split), 
                      sets the cookie, and redirects back to homepage. The redirect causes the function to run again, 
                      and this time it will find the cookie and serve the appropriate version.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">CloudFront Function Limits</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-vibrant-cyan-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">Runtime</h3>
                    <ul className="space-y-2 text-black font-bold text-sm">
                      <li>• cloudfront-js-2.0 runtime</li>
                      <li>• Limited JavaScript subset</li>
                      <li>• No async/await</li>
                      <li>• No external API calls</li>
                      <li>• No file system access</li>
                    </ul>
                  </div>
                  
                  <div className="bg-vibrant-cyan-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">Performance</h3>
                    <ul className="space-y-2 text-black font-bold text-sm">
                      <li>• &lt; 1ms execution time</li>
                      <li>• Free (included in CloudFront)</li>
                      <li>• Runs at all edge locations</li>
                      <li>• No cold starts</li>
                      <li>• Automatic scaling</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Try It Yourself Tab */}
          {activeTab === 'try-it' && (
            <div className="space-y-8">
              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase text-center">Experience the Edge Computing Demo</h2>
                <p className="text-lg font-bold text-black mb-8 leading-relaxed text-center">
                  Click the buttons below to see how CloudFront Functions route you to different versions. 
                  Your choice will be saved in a cookie so you'll see the same version on future visits.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-vibrant-cyan border-4 border-black p-8 shadow-brutal text-center">
                    <h3 className="text-3xl font-black text-black mb-4 uppercase">Version A</h3>
                    <p className="text-black font-bold mb-6">
                      See what Version A looks like
                    </p>
                    <Button
                      variant="primary"
                      onClick={() => window.location.href = '/?version=A'}
                      className="w-full"
                    >
                      Force Version A
                    </Button>
                  </div>
                  
                  <div className="bg-vibrant-pink border-4 border-black p-8 shadow-brutal text-center">
                    <h3 className="text-3xl font-black text-black mb-4 uppercase">Version B</h3>
                    <p className="text-black font-bold mb-6">
                      See what Version B looks like
                    </p>
                    <Button
                      variant="primary"
                      onClick={() => window.location.href = '/?version=B'}
                      className="w-full"
                    >
                      Force Version B
                    </Button>
                  </div>
                  
                  <div className="bg-vibrant-turquoise border-4 border-black p-8 shadow-brutal text-center md:col-span-2">
                    <h3 className="text-3xl font-black text-black mb-4 uppercase">Automatic Assignment</h3>
                    <p className="text-black font-bold mb-6">
                      Visit the homepage to see automatic edge computing assignment in action!
                    </p>
                    <Button
                      variant="primary"
                      onClick={() => {
                        // Clear cookie first, then go to home for automatic assignment
                        document.cookie = 'ab-test-group=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT';
                        window.location.href = '/';
                      }}
                      className="w-full"
                    >
                      Try Automatic Assignment (Clears Cookie)
                    </Button>
                  </div>
                </div>

                <div className="bg-yellow-100 border-2 border-black p-6">
                  <h3 className="text-xl font-black text-black mb-3 uppercase">Demonstrate Edge Computing</h3>
                  <p className="text-black font-bold mb-4">
                    To see the CloudFront Function in action, use query parameters:
                  </p>
                  <div className="space-y-2">
                    <code className="block bg-white px-4 py-2 border-2 border-black text-black font-mono text-sm">
                      /?version=A
                    </code>
                    <code className="block bg-white px-4 py-2 border-2 border-black text-black font-mono text-sm">
                      /?version=B
                    </code>
                    <code className="block bg-white px-4 py-2 border-2 border-black text-black font-mono text-sm">
                      /?version=control
                    </code>
                  </div>
                  <p className="text-black font-bold text-sm mt-4">
                    This demonstrates edge computing: the function runs at the edge (&lt; 1ms), sets a cookie, and redirects. 
                    After the redirect, the function runs again and sees the cookie, routing you to the appropriate page.
                  </p>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">Test the Edge Computing Behavior</h2>
                <div className="space-y-4">
                  <div className="bg-vibrant-cyan-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">Step 1: Visit Homepage (No Cookie)</h3>
                    <p className="text-black font-bold mb-4">
                      Go to <code className="bg-white px-2 py-1 border border-black">/</code> - you'll see the hub page. 
                      This demonstrates the default behavior when no cookie exists.
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-turquoise-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">Step 2: Set Cookie via Query Param</h3>
                    <p className="text-black font-bold mb-4">
                      Visit <code className="bg-white px-2 py-1 border border-black">/?version=A</code> or <code className="bg-white px-2 py-1 border border-black">/?version=B</code>. 
                      The CloudFront Function at the edge will set a cookie and redirect. Watch it work!
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-pink-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">Step 3: Cookie Persistence</h3>
                    <p className="text-black font-bold mb-4">
                      Now visit <code className="bg-white px-2 py-1 border border-black">/</code> again - you'll see the same version because the cookie persists. 
                      This demonstrates how edge computing maintains user state.
                    </p>
                  </div>
                  
                  <div className="bg-vibrant-orange-light border-2 border-black p-6">
                    <h3 className="text-xl font-black text-black mb-3 uppercase">Step 4: Clear Cookie (Optional)</h3>
                    <p className="text-black font-bold">
                      Open browser developer tools (F12), clear the <code className="bg-white px-2 py-1 border border-black">ab-test-group</code> cookie, 
                      and visit <code className="bg-white px-2 py-1 border border-black">/</code> again - you'll see the hub page again.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border-4 border-black p-8 shadow-brutal">
                <h2 className="text-4xl font-black text-black mb-6 uppercase">What to Observe</h2>
                <ul className="space-y-4 text-black font-bold text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">⚡</span>
                    <span><strong>Speed:</strong> The routing happens instantly with no loading delay - that's edge computing!</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">🍪</span>
                    <span><strong>Consistency:</strong> Once assigned, you see the same version every time - check the cookie in dev tools</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">📄</span>
                    <span><strong>Static Files:</strong> After routing, you're just viewing static HTML files - no backend API calls</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl">🌍</span>
                    <span><strong>Global:</strong> This works the same way whether you're in New York, London, or Tokyo - edge locations worldwide</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
    </PageLayout>
  )
}

