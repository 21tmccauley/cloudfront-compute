import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TerraformSecurityPage from './pages/TerraformSecurityPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TerraformSecurityPage />
  </StrictMode>,
)


