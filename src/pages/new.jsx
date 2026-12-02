import * as React from 'react'
import { Link, useLocation } from 'wouter'

import { l } from '@atproto/lex'

import { useATProto } from '../hooks/atproto'
import { parseAtProtoUri } from '../utils/atproto'
// Generated schema for the app's custom "post" lexicon (see lexicons/us/polhem/atproto-starter/post.json)
import post from '../__generated__/lexicons/us/polhem/atproto-starter/post'

/*
 * "New post" page component (mounted to "/new" route in src/components/router.jsx)
 */

export default function NewPost() {
  const { lexClient, accountProfile } = useATProto()
  const [location, navigate] = useLocation()
  const [submitting, setSubmitting] = React.useState(false)

  const handleFormSubmit = React.useCallback(
    function (event) {
      event.preventDefault()

      if (!submitting) {
        setSubmitting(true)

        const formData = new FormData(event.target)

        // Create a new record in the logged-in user's repo. The "post" schema tells
        // the client which collection to write to (us.polhem.atproto-starter.post).
        lexClient
          .create(
            post,
            {
              content: formData.get('content'),
              // Lexicon "datetime" fields must be ISO 8601 strings
              createdAt: l.currentDatetimeString(),
            },
            // Check the record against the lexicon in the browser before sending it
            { validateRequest: true }
          )
          .then((response) => {
            const { rkey } = parseAtProtoUri(response.uri)

            navigate(`/post?repo=${accountProfile.handle}&rkey=${rkey}`)
          })
          .catch((error) => {
            alert(`Could not create post: ${error.message}`)
            setSubmitting(false)
          })
      }
    },
    [lexClient, accountProfile, submitting, navigate]
  )

  if (!lexClient) {
    return <p>Loading...</p>
  }

  if (!accountProfile) {
    return (
      <p>
        You must be logged in to create a post.{' '}
        <Link href="/login">Click here to log in.</Link>
      </p>
    )
  }

  return (
    <>
      <h1>Create a new record using a custom lexicon</h1>
      <p>
        Submitting this form will create a new record in your Personal Data
        Server repository under the <code>us.polhem.atproto-starter.post</code>{' '}
        collection.
      </p>
      <p>
        Note: Posts created here will not appear on Bluesky, but will be
        publicly visible in your PDS repository.
      </p>
      <form onSubmit={handleFormSubmit}>
        <div>
          <label>
            Content
            <br />
            <textarea rows="8" name="content" className="textarea" />
          </label>
        </div>
        <div>
          {submitting ? (
            <button className="btn--create" disabled>
              Please wait...
            </button>
          ) : (
            <button className="btn--create">Create post</button>
          )}
        </div>
      </form>
    </>
  )
}
