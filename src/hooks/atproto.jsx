import * as React from 'react'
import { Client } from '@atproto/lex'

import { useOAuth } from './oauth'
// Generated schema for Bluesky's "getProfile" API (see lexicons.json)
import getProfile from '../__generated__/lexicons/app/bsky/actor/getProfile'

/*
 * This file defines a React context, provider component,
 * and hook for using AT Protocol API clients from @atproto/lex.
 */

// Bluesky's AppView service, which serves aggregated data like profiles
const BSKY_APPVIEW_URL = 'https://public.api.bsky.app'
const BSKY_APPVIEW_DID = 'did:web:api.bsky.app#bsky_appview'

const atProtoContext = React.createContext()

export function ATProtoProvider({ children }) {
  // Get OAuth client and session (configured in src/hooks/oauth.jsx)
  const { client: oAuthClient, session } = useOAuth()

  // "bskyClient" calls Bluesky APIs (e.g. app.bsky.actor.getProfile)
  const [bskyClient, setBskyClient] = React.useState()
  // "lexClient" reads & writes records in users' repos, using the app's own lexicons
  const [lexClient, setLexClient] = React.useState()
  // We fetch the logged-in user's profile automatically and store it as "accountProfile"
  const [accountProfile, setAccountProfile] = React.useState()
  // The "loading" state is used to control execution of the init effect below
  const [loading, setLoading] = React.useState(false)

  // Initialize API clients and fetch account profile if logged-in
  React.useEffect(
    function () {
      // Wait for OAuth client to initialize, and only run if clients do not exist and are not currently loading
      if (oAuthClient && !bskyClient && !loading) {
        setLoading(true)

        if (session && session.sub) {
          // Authenticated clients send requests to the user's PDS using the OAuth session.
          // The "service" option asks the PDS to forward Bluesky API calls to the AppView.
          const bskyClientWithSession = new Client(session, {
            service: BSKY_APPVIEW_DID,
          })

          // Fetch logged-in user profile automatically
          bskyClientWithSession
            .call(getProfile, { actor: session.sub })
            .then((profile) => {
              setAccountProfile(profile)
              setBskyClient(bskyClientWithSession)
              setLexClient(new Client(session))
              setLoading(false)
            })
        } else {
          // Fall back to unauthenticated clients using public endpoints:
          // cache-enabled public.api.bsky.app for Bluesky data...
          setBskyClient(new Client(BSKY_APPVIEW_URL))
          // ...and non-cached bsky.social for reading from custom lexicon collections
          setLexClient(new Client('https://bsky.social'))
          setLoading(false)
        }
      }
    },
    [oAuthClient, bskyClient, session, loading]
  )

  return (
    <atProtoContext.Provider value={{ bskyClient, lexClient, accountProfile }}>
      {children}
    </atProtoContext.Provider>
  )
}

export function useATProto() {
  return React.useContext(atProtoContext)
}
