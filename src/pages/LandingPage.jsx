import { useEffect, useState } from 'react'
import Button from '../components/Button'

export default function LandingPage() {
  const [redirecting, setRedirecting] = useState(true)

  useEffect(() => {
    // Check for query parameter first (manual override)
    const urlParams = new URLSearchParams(window.location.search)
    const versionParam = urlParams.get('version')
    
    if (versionParam) {
      // Redirect based on query parameter
      if (versionParam === 'A' || versionParam === 'a') {
        window.location.href = '/versionA.html'
        return
      } else if (versionParam === 'B' || versionParam === 'b') {
        window.location.href = '/versionB.html'
        return
      }
    }

    // Check for cookie
    const cookies = document.cookie.split(';')
    const abTestCookie = cookies.find(cookie => 
      cookie.trim().startsWith('ab-test-group=')
    )
    
    if (abTestCookie) {
      const version = abTestCookie.split('=')[1].trim()
      if (version === 'A') {
        window.location.href = '/versionA.html'
        return
      } else if (version === 'B') {
        window.location.href = '/versionB.html'
        return
      }
    }

    // No cookie or query param - random assignment (for development)
    // In production, CloudFront function handles this
    const randomVersion = Math.random() < 0.5 ? 'A' : 'B'
    document.cookie = `ab-test-group=${randomVersion}; path=/; max-age=31536000` // 1 year
    
    if (randomVersion === 'A') {
      window.location.href = '/versionA.html'
    } else {
      window.location.href = '/versionB.html'
    }
  }, [])

  // Show navigation for manual testing (in case redirect doesn't work)
  return (
    <div className="min-h-screen bg-purple-400 flex items-center justify-center px-6">
      <div className="text-center max-w-lg mx-auto">
        {redirecting ? (
          <div className="bg-white border-4 border-black p-16 shadow-brutal">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-black border-t-transparent mx-auto mb-8"></div>
            <p className="text-black text-xl font-black uppercase">Redirecting...</p>
          </div>
        ) : (
          <div className="bg-white border-4 border-black p-12 shadow-brutal">
            <h1 className="text-5xl md:text-6xl font-black text-black mb-4 uppercase leading-tight">
              A/B Testing
            </h1>
            <p className="text-lg font-bold text-black mb-8">
              Compare two versions to measure performance
            </p>
            <div className="space-y-4 mb-8">
              <Button 
                variant="primary" 
                onClick={() => window.location.href = '/versionA.html'}
                className="w-full"
              >
                VIEW VERSION A
              </Button>
              <Button 
                variant="primary" 
                onClick={() => window.location.href = '/versionB.html'}
                className="w-full"
              >
                VIEW VERSION B
              </Button>
            </div>
            <div className="text-xs font-bold text-black space-y-1 bg-gray-100 border-2 border-black p-4">
              <p>CloudFront Functions handle automatic redirects</p>
              <p>Cookie-based assignment ensures consistency</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

