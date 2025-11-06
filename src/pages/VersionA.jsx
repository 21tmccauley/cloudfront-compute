import * as Dialog from '@radix-ui/react-dialog'
import Button from '../components/Button'
import Card from '../components/Card'

export default function VersionA() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to Version A
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              This is the A version of our A/B test
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card
              title="Feature Highlight"
              description="Experience our streamlined design with a focus on clarity and simplicity."
            />
            <Card
              title="Performance"
              description="Optimized for speed and efficiency with modern web technologies."
            />
          </div>

          <div className="flex justify-center gap-4">
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <Button variant="primary">Learn More</Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full">
                  <Dialog.Title className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                    Version A Details
                  </Dialog.Title>
                  <Dialog.Description className="text-gray-600 dark:text-gray-300 mb-6">
                    This is version A of the A/B test. It features a clean, modern design with a focus on user experience.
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

