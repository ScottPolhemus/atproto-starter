import * as React from 'react'
import { Link } from 'wouter'

import { useATProto } from '../hooks/atproto'
import { useOAuth } from '../hooks/oauth'

/*
 * "Home" page component (mounted to "/" route in src/components/router.jsx)
 */

const EXAMPLE_POST_HREF = `/post?repo=polhem.us&rkey=3lhbmvufpft2h`

export default function Home() {
  const { bskyClient, accountProfile } = useATProto()
  const { client, session } = useOAuth()
  
  const logOut = React.useCallback(function() {
    client.revoke(session.sub).then(() => {
      window.location.reload()
    })
  }, [client, session])

  if (!bskyClient) {
    return (
      <p>Loading...</p>
    )
  }

  return (
    <div className="intro">
      <h1>Hello AT&nbsp;Protocol!</h1>
      <p></p>
      {accountProfile ? (
        <>
          <p>Welcome, <Link href={`/profile?actor=${accountProfile.handle}`}>@{accountProfile.displayName}</Link>. <button onClick={logOut}>Log out</button></p>
          <p><Link href="/new">Click here</Link> to create a new record, or check out the example post <Link href={EXAMPLE_POST_HREF}>here</Link>.</p>
        </>
      ) : (
        <>
          <p><Link href="/login">Log in</Link> to get started, or view an example post record <Link href={EXAMPLE_POST_HREF}>here</Link>.</p>
        </>
      )}
    </div>
  )
}
