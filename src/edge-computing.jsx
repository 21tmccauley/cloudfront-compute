import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import EdgeComputingPage from './pages/EdgeComputingPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EdgeComputingPage />
  </StrictMode>,
)


