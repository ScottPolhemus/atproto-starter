import * as React from 'react'

import { useOAuth } from '../hooks/oauth'

/*
 * "Login" page component (mounted to "/login" route in src/components/router.jsx)
 */

export default function Login() {
  const { client } = useOAuth()
  const [submitting, setSubmitting] = React.useState(false)

  const onSubmitForm = React.useCallback(
    (event) => {
      event.preventDefault()

      // We can't log in using the Glitch preview pane because external redirects and pop-ups are blocked by the Content Security Policy
      if (window.top !== window.self) {
        alert(
          'Sorry! Logging in is not supported in the Glitch preview pane. Open this page in a new window to proceed.'
        )
        return
      }

      if (!submitting) {
        const handle = new FormData(event.target).get('handle')
        client.signIn(handle)
        setSubmitting(true)
      }
    },
    [client, submitting]
  )

  if (!client) {
    return <p>Loading...</p>
  }

  return (
    <div className="login">
      <h1>Log in with AT Protocol</h1>
      <form onSubmit={onSubmitForm}>
        <div>
          <label>
            AT Identifier (e.g. Bluesky username)
            <br />
            <input className="input" type="text" name="handle" required />
          </label>
        </div>
        <div>
          {submitting ? (
            <button disabled className="btn--login">
              Please wait...
            </button>
          ) : (
            <button className="btn--login">Sign in</button>
          )}
        </div>
      </form>
      <p>
        If you have an account hosted on Bluesky or another compatible server,
        you can use it to sign in here. You will be redirected to the provider's
        site to complete your login.
      </p>
    </div>
  )
}
