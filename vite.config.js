import fs from 'fs'
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite plugin for generating OAuth client metadata for AT Protocol
function oAuthClientMetadata() {
  // Full hostname for the deployed app, used for OAuth configuration. Override with the APP_HOST env var for a different domain.
  const VITE_APP_HOST = process.env.APP_HOST || 'https://scottpolhemus.github.io/atproto-starter'

  // https://github.com/bluesky-social/atproto/tree/main/packages/oauth/oauth-client-browser#setup
  const metadata = {
    client_id: `${VITE_APP_HOST}/assets/oauth-client-metadata.json`,
    client_name: 'ATProto Starter',
    client_uri: VITE_APP_HOST,
    redirect_uris: [VITE_APP_HOST],
    scope: 'atproto transition:generic',
    grant_types: ['authorization_code', 'refresh_token'],
    response_types: ['code'],
    token_endpoint_auth_method: 'none',
    application_type: 'web',
    dpop_bound_access_tokens: true,
  }

  return {
    name: 'oauth-client-metadata',
    config: function () {
      return {
        define: {
          // Expose "VITE_APP_HOST" to app code as an environment variable
          'import.meta.env.VITE_APP_HOST': JSON.stringify(VITE_APP_HOST),
        },
        server: {
          proxy: {
            // Serve oauth-client-metadata.json from dev server
            '/assets/oauth-client-metadata.json': {
              target: VITE_APP_HOST,
              bypass: function (req, res) {
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify(metadata))
              },
            },
          },
        },
      }
    },
    // Generate static oauth-client-metadata.json file when bundling app for production
    writeBundle: function (options) {
      const fileName = `${options.dir}/assets/oauth-client-metadata.json`
      fs.writeFileSync(fileName, JSON.stringify(metadata))
      console.log(`Generated ${fileName}`)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    outDir: 'build',
  },
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
      '@lexicons': path.resolve(process.cwd(), 'src/__generated__/lexicons'),
    }
  },
  plugins: [react(), oAuthClientMetadata()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    hmr: { clientPort: 443 },
    allowedHosts: true,
  },
})
