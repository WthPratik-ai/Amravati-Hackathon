import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './styles/globals.css'
import './lib/i18n'  // ← THIS LINE MUST BE HERE!

// Recover cleanly when a new deployment replaces lazy-loaded chunk hashes
window.addEventListener('vite:preloadError', (event) => {
  const key = 'vite_preload_reloaded'
  try {
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1')
      event.preventDefault()
      window.location.reload()
    }
  } catch {
    // Ignore storage errors
  }
})
setTimeout(() => {
  try {
    sessionStorage.removeItem('vite_preload_reloaded')
  } catch {
    // Ignore storage errors
  }
}, 10000)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
