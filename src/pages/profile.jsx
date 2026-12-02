import * as React from 'react'
import { Link, useSearchParams } from 'wouter'

import { useATProto } from '../hooks/atproto'
import { useOAuth } from '../hooks/oauth'
import { parseAtProtoUri } from '../utils/atproto'
// Generated schema for Bluesky's "getProfile" API (see lexicons.json)
import getProfile from '../__generated__/lexicons/app/bsky/actor/getProfile'
// Generated schema for the app's custom "post" lexicon (see lexicons/us/polhem/atproto-starter/post.json)
import post from '../__generated__/lexicons/us/polhem/atproto-starter/post'

/*
 * "Profile" page component (mounted to "/profile" route in src/components/router.jsx)
 *
 * Visit this route with an "actor" query parameter to view a user's profile.
 * e.g.: /profile?actor=polhem.us
 */

export default function Profile() {
  const [params] = useSearchParams()
  const { session } = useOAuth()
  const { bskyClient, lexClient } = useATProto()
  const [profile, setProfile] = React.useState()
  const [posts, setPosts] = React.useState()
  const [postsLoading, setPostsLoading] = React.useState(false)

  const actor = params.get('actor')
  const isLoggedInUserProfile = !!session && profile?.did === session.sub

  // Fetch user profile once bskyClient is initialized
  React.useEffect(
    function () {
      if (bskyClient && actor && !profile) {
        // Fetch requested user profile from Bluesky API
        bskyClient.call(getProfile, { actor }).then(setProfile)
      }
    },
    [bskyClient, actor, profile]
  )

  // Callback for refreshing posts list
  const refreshPosts = React.useCallback(
    function () {
      setPostsLoading(true)

      // List records in the user's "us.polhem.atproto-starter.post" collection.
      // Each record is checked against the lexicon and has a "valid" flag.
      lexClient.list(post, { repo: actor }).then((response) => {
        setPosts(response.records)
        setPostsLoading(false)
      })
    },
    [lexClient, actor]
  )

  // Fetch initial user posts once lexClient is initialized
  React.useEffect(
    function () {
      if (lexClient && typeof posts === 'undefined' && !postsLoading) {
        refreshPosts()
      }
    },
    [lexClient, posts, postsLoading, refreshPosts]
  )

  const deletePost = React.useCallback(
    function ({ repo, rkey }) {
      if (
        confirm(
          'Are you sure you want to delete this post? This cannot be undone.'
        )
      ) {
        lexClient.delete(post, { repo, rkey }).then(refreshPosts)
      }
    },
    [lexClient, refreshPosts]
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
          {posts.map(({ uri, value, valid }) => {
            const { rkey } = parseAtProtoUri(uri)

            return (
              <li key={rkey}>
                {valid ? (
                  <p className="post-preview">
                    {value.content.slice(0, 300)}
                    {value.content.length > 300 && '…'}
                  </p>
                ) : (
                  <p className="post-preview">
                    <em>This record doesn't match the post lexicon.</em>
                  </p>
                )}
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
