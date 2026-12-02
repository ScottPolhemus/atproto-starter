import * as React from 'react'
import { Link, useSearchParams } from 'wouter'
import Markdown from 'react-markdown'

import { useATProto } from '../hooks/atproto'
// Generated schema for Bluesky's "getProfile" API (see lexicons.json)
import getProfile from '../__generated__/lexicons/app/bsky/actor/getProfile'
// Generated schema for the app's custom "post" lexicon (see lexicons/us/polhem/atproto-starter/post.json)
import post from '../__generated__/lexicons/us/polhem/atproto-starter/post'

/*
 * "Post" page component (mounted to "/post" route in src/components/router.jsx)
 *
 * Visit this route with "repo" and "rkey" query parameters to view a post record within the app's collection
 * e.g.: /post?repo=polhem.us&rkey=3lhbmvufpft2h
 */

export default function ViewPost() {
  const [params] = useSearchParams()
  const { bskyClient, lexClient } = useATProto()
  const [profile, setProfile] = React.useState()
  const [record, setRecord] = React.useState()
  const [error, setError] = React.useState()
  const [view, setView] = React.useState('pretty')

  const repo = params.get('repo')
  const rkey = params.get('rkey')

  // Fetch user profile
  React.useEffect(
    function () {
      if (bskyClient && repo && !profile) {
        // Fetch requested user profile from Bluesky API
        bskyClient.call(getProfile, { actor: repo }).then(setProfile)
      }
    },
    [bskyClient, repo, profile]
  )

  // Fetch post details
  React.useEffect(
    function () {
      if (lexClient && repo && rkey && !record) {
        // Fetch the record and validate it against the "post" lexicon.
        // This throws if the record is missing or doesn't match the schema.
        lexClient
          .get(post, { repo, rkey })
          .then(setRecord)
          .catch(setError)
      }
    },
    [lexClient, repo, rkey, record]
  )

  const onChangeView = React.useCallback(function (event) {
    setView(event.target.value)
  }, [])

  if (error) {
    return <p>Could not load post: {error.message}</p>
  }

  if (!profile || !record) {
    return <p>Loading...</p>
  }

  return (
    <>
      <h1>
        Post from {profile.displayName} (
        <Link href={`/profile?actor=${profile.handle}`}>@{profile.handle}</Link>
        )
      </h1>
      <div className="profile-pic-wrapper">
        <img
          className="profile-pic"
          src={profile.avatar}
        />
        <h2>
          {new Date(record.value.createdAt).toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </h2>
      </div>
      <div>
        <strong>
          View post as:
          <br />
        </strong>
        <label>
          <input
            type="radio"
            name="view"
            value="pretty"
            checked={view === 'pretty'}
            onChange={onChangeView}
          />
          Rich text (rendered from Markdown)
        </label>
        <label>
          <input
            type="radio"
            name="view"
            value="raw"
            checked={view === 'raw'}
            onChange={onChangeView}
          />
          Record data (JSON)
        </label>
      </div>
      {view === 'pretty' && (
        <div className="content-pretty">
          <Markdown>{record.value.content}</Markdown>
        </div>
      )}
      {view === 'raw' && (
        <pre className="content-raw">{JSON.stringify(record, null, 2)}</pre>
      )}
    </>
  )
}
