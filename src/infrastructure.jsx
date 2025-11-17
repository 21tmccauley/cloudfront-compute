import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import InfrastructurePage from './pages/InfrastructurePage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InfrastructurePage />
  </StrictMode>,
)


