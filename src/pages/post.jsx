import * as React from 'react'
import { Link, useSearchParams } from 'wouter'
import Markdown from 'react-markdown'

import { useATProto } from '../hooks/atproto'

/*
 * "Post" page component (mounted to "/post" route in src/components/router.jsx)
 *
 * Visit this route with "repo" and "rkey" query parameters to view a post record within the app's collection
 * e.g.: /post?repo=polhem.us&rkey=3lhbmvufpft2h
 */

export default function ViewPost() {
  const [params] = useSearchParams()
  const { agent, atProtoStarter } = useATProto()
  const [profile, setProfile] = React.useState()
  const [post, setPost] = React.useState()
  const [view, setView] = React.useState('pretty')

  const repo = params.get('repo')
  const rkey = params.get('rkey')

  // Fetch user profile
  React.useEffect(
    function () {
      if (agent && repo && !profile) {
        // Fetch requested user profile from Bluesky API
        agent.getProfile({ actor: repo }).then((response) => {
          setProfile(response.data)
        })
      }
    },
    [agent, repo, profile]
  )

  // Fetch post details
  React.useEffect(
    function () {
      if (atProtoStarter && repo && rkey && !post) {
        atProtoStarter.post
          .get({
            repo,
            rkey,
          })
          .then(setPost)
      }
    },
    [atProtoStarter, repo, rkey, post]
  )

  const onChangeView = React.useCallback(function (event) {
    setView(event.target.value)
  }, [])

  if (!profile || !post) {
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
          {new Date(post.value.createdAt).toLocaleDateString(undefined, {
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
        <Markdown className="content-pretty">{post.value.content}</Markdown>
      )}
      {view === 'raw' && (
        <pre className="content-raw">{JSON.stringify(post, null, 2)}</pre>
      )}
    </>
  )
}
