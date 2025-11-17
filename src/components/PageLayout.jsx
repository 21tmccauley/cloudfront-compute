/**
 * Centralized page layout component
 * Provides consistent white background and container styling across all pages
 */
export default function PageLayout({ children, className = '' }) {
  return (
    <div className={`min-h-screen bg-white ${className}`}>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </div>
    </div>
  )
}

