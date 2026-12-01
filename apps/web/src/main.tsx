import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './app/app'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/site.css'
import './styles/effects.css'

const container = document.getElementById('root')

const site = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (container?.firstElementChild) {
  hydrateRoot(container, site)
} else if (container) {
  createRoot(container).render(site)
}
