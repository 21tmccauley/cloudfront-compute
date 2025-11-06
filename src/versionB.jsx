import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import VersionB from './pages/VersionB'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <VersionB />
  </StrictMode>,
)

