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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <div className="text-center">
        {redirecting ? (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Redirecting...</p>
          </>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              A/B Test Landing Page
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              In production, CloudFront handles the redirect. For testing:
            </p>
            <div className="flex flex-col gap-3">
              <Button 
                variant="primary" 
                onClick={() => window.location.href = '/versionA.html'}
              >
                Go to Version A
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => window.location.href = '/versionB.html'}
              >
                Go to Version B
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

