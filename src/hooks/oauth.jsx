import * as React from 'react'
import { BrowserOAuthClient } from '@atproto/oauth-client-browser'

/*
 * This file defines a React context, provider component,
 * and hook for using the AT Protocol browser-based OAuth client.
 */

const oAuthContext = React.createContext()

export function OAuthProvider({ children }) {
  // "client" is the browser OAuth client instance
  const [client, setClient] = React.useState()
  // "session" holds the current session data (if logged-in)
  const [session, setSession] = React.useState()
  // The "loading" state is used to control execution of the init effect below
  const [loading, setLoading] = React.useState(false)

  // Initialize browser OAuth client and store session data if logged-in
  React.useEffect(function () {
    // Only run if client does not exist and is not currently loading
    if (!loading && !client) {
      setLoading(true)
      
      // Load ATProto OAuth client using metadata JSON file (generated in vite.config.js)
      BrowserOAuthClient.load({
        clientId: `${import.meta.env.VITE_APP_HOST}/assets/oauth-client-metadata.json`,
        // https://github.com/bluesky-social/atproto/tree/main/packages/oauth/oauth-client-browser#handle-resolver
        handleResolver: 'https://bsky.social',
      }).then(function (client) {
        // Initialize client
        client.init().then((result) => {
          if (result?.session) {
            // Save current session if logged-in
            setSession(result.session)
          }

          // Save client
          setClient(client) 
          setLoading(false)
        })
      })
    }
  }, [client, loading])

  return (
    <oAuthContext.Provider
      value={{
        client,
        session,
      }}
    >
      {children}
    </oAuthContext.Provider>
  )
}

export function useOAuth() {
  return React.useContext(oAuthContext)
}
