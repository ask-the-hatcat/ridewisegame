import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Testing aid: /?reset forgets this device's progress and starts the quiz over.
if (new URLSearchParams(window.location.search).has('reset')) {
  localStorage.removeItem('motoiq:progress:v1')
  window.history.replaceState(null, '', '/')
}

// iOS Safari applies :active (the Pressed state) only when a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
