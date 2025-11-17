import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import EdgeComputingPage from './pages/EdgeComputingPage'
import VersionAPage from './pages/VersionAPage'
import VersionBPage from './pages/VersionBPage'

// Simple routing based on current pathname
function App() {
  const path = window.location.pathname

  if (path.includes('versionA') || path.includes('version-a')) {
    return <VersionAPage />
  }

  if (path.includes('versionB') || path.includes('version-b')) {
    return <VersionBPage />
  }

  if (path.includes('edge-computing') || path.includes('edge-compute')) {
    return <EdgeComputingPage />
  }

  // Default to Edge Computing explanation page
  return <EdgeComputingPage />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
