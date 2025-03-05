import * as React from 'react'
import { Link, useLocation } from 'wouter'

import { useATProto } from '../hooks/atproto'
import { parseAtProtoUri } from '../utils/atproto'

/*
 * "New post" page component (mounted to "/new" route in src/components/router.jsx)
 */

export default function NewPost() {
  const { atProtoStarter, accountProfile } = useATProto()
  const [location, navigate] = useLocation()
  const [submitting, setSubmitting] = React.useState(false)

  const handleFormSubmit = React.useCallback(
    function (event) {
      event.preventDefault()

      if (!submitting) {
        const formData = new FormData(event.target)
        const data = {
          content: formData.get('content'),
          createdAt: new Date().toString(),
        }

        atProtoStarter.post
          .create(
            {
              repo: accountProfile.handle,
            },
            data
          )
          .then((response) => {
            const { rkey } = parseAtProtoUri(response.uri)

            navigate(`/post?repo=${accountProfile.handle}&rkey=${rkey}`)
          })
      }
    },
    [atProtoStarter, accountProfile, submitting, navigate]
  )

  if (!atProtoStarter) {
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
