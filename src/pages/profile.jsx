import * as React from 'react'
import { Link, useSearchParams } from 'wouter'

import { useATProto } from '../hooks/atproto'
import { useOAuth } from '../hooks/oauth'
import { parseAtProtoUri } from '../utils/atproto'

/*
 * "Profile" page component (mounted to "/profile" route in src/components/router.jsx)
 *
 * Visit this route with an "actor" query parameter to view a user's profile.
 * e.g.: /profile?actor=polhem.us
 */

export default function Profile() {
  const [params] = useSearchParams()
  const { session } = useOAuth()
  const { agent, atProtoStarter, accountProfile } = useATProto()
  const [profile, setProfile] = React.useState()
  const [posts, setPosts] = React.useState()
  const [postsLoading, setPostsLoading] = React.useState(false)

  const actor = params.get('actor')
  const isLoggedInUserProfile = !!session && profile?.did === session.sub

  // Fetch user profile once ATProto agent is initialized
  React.useEffect(
    function () {
      if (agent && actor && !profile) {
        // Fetch requested user profile from Bluesky API
        agent.getProfile({ actor }).then((response) => {
          setProfile(response.data)
        })
      }
    },
    [agent, actor, profile]
  )

  // Callback for refreshing posts list
  const refreshPosts = React.useCallback(
    function () {
      setPostsLoading(true)

      atProtoStarter.post
        .list({
          repo: actor,
        })
        .then((response) => {
          setPosts(response.records)
          setPostsLoading(false)
        })
    },
    [atProtoStarter, actor]
  )

  // Fetch initial user posts once atProtoStarter client is initialized
  React.useEffect(
    function () {
      if (atProtoStarter && typeof posts === 'undefined' && !postsLoading) {
        refreshPosts()
      }
    },
    [atProtoStarter, posts, postsLoading, refreshPosts]
  )

  const deletePost = React.useCallback(
    function ({ repo, rkey }) {
      if (
        confirm(
          'Are you sure you want to delete this post? This cannot be undone.'
        )
      ) {
        atProtoStarter.post
          .delete({
            repo,
            rkey,
          })
          .then(refreshPosts)
      }
    },
    [atProtoStarter]
  )

  if (!profile) {
    return <p>Loading...</p>
  }

  return (
    <>
      <h1>
        {profile.displayName} (@{profile.handle})
      </h1>
      <div className="profile-pic-wrapper">
        <img
          className="profile-pic"
          src={profile.avatar}
          width="128"
          height="128"
        />
        <a href={`https://bsky.app/profile/${profile.handle}`} target="_top">
          View profile on Bluesky
        </a>
      </div>
      {isLoggedInUserProfile && (
        <p>
          <Link href="/new">Create a new post</Link>
        </p>
      )}
      <h2>Posts</h2>
      {postsLoading && <p>Loading posts...</p>}
      {!postsLoading && !posts?.length && (
        <p>No posts found in `us.polhem.atproto-starter.post` collection.</p>
      )}
      {!!posts?.length && (
        <ul>
          {posts.map(({ uri, value }) => {
            const { rkey } = parseAtProtoUri(uri)

            return (
              <li key={rkey}>
                <p className="post-preview">
                  {value.content.slice(0, 300)}
                  {value.content.length > 300 && '…'}
                </p>
                <div className="post-footer">
                  <p>
                    <Link href={`/post?repo=${actor}&rkey=${rkey}`}>
                      View Post
                    </Link>
                  </p>
                  {isLoggedInUserProfile && (
                    <p>
                      <button onClick={() => deletePost({ repo: actor, rkey })}>
                        Delete Post
                      </button>
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
