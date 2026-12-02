import * as React from 'react'
import { Agent } from '@atproto/api'
import { Client } from '@atproto/lex'

import { useOAuth } from './oauth'

/*
 * This file defines a React context, provider component,
 * and hook for using the AT Protocol API Agent.
 */

const atProtoContext = React.createContext()

export function ATProtoProvider({ children }) {
  // Get OAuth client and session (configured in src/hooks/oauth.jsx)
  const { client: oAuthClient, session } = useOAuth()

  // "agent" is the primary API client for handling common ATProto and Bluesky resources
  const [agent, setAgent] = React.useState()
  // "lexClient" is a generic client for reading & writing records using the app's own lexicons (see src/lexicons)
  const [lexClient, setLexClient] = React.useState()
  // We fetch the logged-in user's profile automatically and store it as "accountProfile"
  const [accountProfile, setAccountProfile] = React.useState()
  // The "loading" state is used to control execution of the init effect below
  const [loading, setLoading] = React.useState(false)

  // Initialize ATProto agent and fetch account profile if logged-in
  React.useEffect(
    function () {
      // Wait for OAuth client to initialize, and only run if agent does not exist and is not currently loading
      if (oAuthClient && !agent && !loading) {
        setLoading(true)

        if (session && session.sub) {
          // Initialize authenticated agent using OAuth session
          const agentWithSession = new Agent(session)

          // Fetch logged-in user profile automatically
          agentWithSession
            .getProfile({ actor: session.sub })
            .then((response) => {
              setAccountProfile(response.data)
              setAgent(agentWithSession)
              setLexClient(new Client(session))
              setLoading(false)
            })
        } else {
          // Fall back to unauthenticated agent using cache-enabled public.api.bsky.app endpoints
          setAgent(new Agent('https://public.api.bsky.app'))
          // Use non-cached bsky.social endpoints for reading from custom lexicon collections
          setLexClient(new Client('https://bsky.social'))
          setLoading(false)
        }
      }
    },
    [oAuthClient, agent, session, loading]
  )

  return (
    <atProtoContext.Provider value={{ agent, accountProfile, lexClient }}>
      {children}
    </atProtoContext.Provider>
  )
}

export function useATProto() {
  return React.useContext(atProtoContext)
}
