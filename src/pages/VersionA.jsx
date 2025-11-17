import * as Dialog from '@radix-ui/react-dialog'
import Button from '../components/Button'
import { goToHome } from '../utils/navigation'

export default function VersionA() {
  return (
    <div className="min-h-screen bg-blue-400">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="bg-yellow-400 border-4 border-black p-8 shadow-brutal">
              <div className="text-sm font-bold mb-4 uppercase tracking-wider">
                A/B Test - Version A
              </div>
              <h1 className="text-6xl md:text-7xl font-black text-black mb-4 leading-tight">
                YOU'RE VIEWING<br />VERSION A
              </h1>
              <p className="text-xl font-bold text-black">
                Part of an A/B testing experiment
              </p>
            </div>
          </div>

          {/* A/B Test Info */}
          <div className="bg-white border-4 border-black p-8 mb-8 shadow-brutal">
            <p className="text-lg font-bold text-black mb-6 leading-relaxed">
              You've been randomly assigned to Version A of this A/B test. Your assignment is stored in a cookie to ensure consistency across visits.
            </p>
            <div className="space-y-3">
              <div className="bg-gray-100 border-2 border-black p-3">
                <p className="text-sm font-bold text-black">
                  Cookie: <code className="bg-yellow-300 px-2 py-1 border-2 border-black">ab-test-group=A</code>
                </p>
              </div>
              <div className="bg-gray-100 border-2 border-black p-3">
                <p className="text-sm font-bold text-black">
                  Override: <code className="bg-yellow-300 px-2 py-1 border-2 border-black">?version=B</code>
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="bg-white border-4 border-black p-6 mb-6 shadow-brutal">
            <h3 className="text-xl font-black text-black mb-4 uppercase">Navigation</h3>
            <div className="space-y-3">
              <Button 
                variant="primary" 
                onClick={() => window.location.href = '/edge-computing.html'}
                className="w-full"
              >
                ← Learn About Edge Computing
              </Button>
              <Button 
                variant="secondary" 
                onClick={goToHome}
                className="w-full"
              >
                Back to Home
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => window.location.href = '/versionB.html'}
                className="w-full"
              >
                View Version B
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => window.location.href = '/infrastructure.html'}
                className="w-full"
              >
                View AWS Infrastructure
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => window.location.href = '/cloudbrute.html'}
                className="w-full"
              >
                CloudBrute Demo
              </Button>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-white border-4 border-black p-8 shadow-brutal">
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <Button className="w-full">ABOUT THIS TEST</Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/60" />
                <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 border-4 border-black shadow-brutal-lg p-8 max-w-lg w-full">
                  <Dialog.Title className="text-3xl font-black text-black mb-6 uppercase">
                    A/B Testing Explained
                  </Dialog.Title>
                  <Dialog.Description className="text-black font-bold space-y-4 mb-8 leading-relaxed">
                    <p>
                      A/B testing compares two versions of a webpage to determine which performs better. You're currently viewing Version A.
                    </p>
                    <p>
                      Your assignment is stored in a cookie, so you'll see the same version on future visits. This ensures consistent test results.
                    </p>
                    <p className="text-sm">
                      This test is powered by AWS CloudFront Functions at the edge for instant redirects.
                    </p>
                  </Dialog.Description>
                  <Dialog.Close asChild>
                    <Button variant="secondary" className="w-full">CLOSE</Button>
                  </Dialog.Close>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </div>
    </div>
  )
}

