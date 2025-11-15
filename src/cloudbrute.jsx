import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CloudBrutePage from './pages/CloudBrutePage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CloudBrutePage />
  </StrictMode>,
)

