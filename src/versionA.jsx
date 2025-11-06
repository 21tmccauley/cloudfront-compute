import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import VersionA from './pages/VersionA'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <VersionA />
  </StrictMode>,
)

