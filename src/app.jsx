import React, { useState, useEffect } from 'react'
import { Router, Link } from 'wouter'

import { useHashLocation } from './hooks/hash-location'
import { OAuthProvider } from './hooks/oauth'
import { ATProtoProvider } from './hooks/atproto'
import PageRouter from './components/router.jsx'
import Seo from './components/seo.jsx'
import './styles/styles.css'

/*
 * App layout component
 */

export default function AppLayout() {
  return (
    <OAuthProvider>
      <ATProtoProvider>
        {/* Hash routing: GitHub Pages can't serve index.html for subpaths */}
        <Router hook={useHashLocation}>
          <Seo />
          <main role="main" className="wrapper">
            <PageRouter />
          </main>
          <footer className="footer">
            <div className="footer-btns">
              <a
                className="btn--remix"
                target="_top"
                href="https://github.com/ScottPolhemus/atproto-starter"
              >
                <span aria-hidden="true">{"</> "}</span>
                View Source
              </a>
            </div>
          </footer>
        </Router>
      </ATProtoProvider>
    </OAuthProvider>
  )
}
