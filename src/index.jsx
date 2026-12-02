import React from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'

import App from './app.jsx'

// Self-hosted font (HK Grotesk, now published as Hanken Grotesk)
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/700.css'

/*
 * Main entry point file (renders App component to root div using React-DOM)
 */

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
)
