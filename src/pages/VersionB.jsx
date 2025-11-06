import * as Dialog from '@radix-ui/react-dialog'
import Button from '../components/Button'
import Card from '../components/Card'

export default function VersionB() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to Version B
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              This is the B version of our A/B test
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card
              title="Enhanced Features"
              description="Discover our redesigned interface with enhanced visual appeal and functionality."
            />
            <Card
              title="Innovation"
              description="Cutting-edge design patterns that push the boundaries of web experiences."
            />
          </div>

          <div className="flex justify-center gap-4">
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <Button variant="primary">Get Started</Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full">
                  <Dialog.Title className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                    Version B Details
                  </Dialog.Title>
                  <Dialog.Description className="text-gray-600 dark:text-gray-300 mb-6">
                    This is version B of the A/B test. It features a bold, vibrant design with enhanced visual elements.
                  </Dialog.Description>
                  <Dialog.Close asChild>
                    <Button variant="secondary">Close</Button>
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

