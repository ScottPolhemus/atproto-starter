import React, { useState, useEffect } from 'react'
import { Router, Link } from 'wouter'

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
        <Router>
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
              <a
                className="btn--remix"
                target="_top"
                href="https://glitch.com/edit/#!/remix/atproto-starter"
              >
                <img src="https://cdn.glitch.com/605e2a51-d45f-4d87-a285-9410ad350515%2FLogo_Color.svg?v=1618199565140" alt="" />
                Remix on Glitch
              </a>
            </div>
          </footer>
        </Router>
      </ATProtoProvider>
    </OAuthProvider>
  )
}
