import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ImagesComponent } from './react-learnings/ImagesComponent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ImagesComponent />
  </StrictMode>,
)
