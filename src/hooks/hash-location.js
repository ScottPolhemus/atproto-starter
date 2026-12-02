import { useSyncExternalStore } from 'react'

/*
 * Hash-based location hook for wouter.
 *
 * GitHub Pages can't rewrite unknown paths to index.html, so direct visits to
 * e.g. "/login" would 404. Instead, routes live in the URL hash:
 *   https://example.com/#/profile?actor=alice.bsky.social
 *
 * The query string stays inside the hash, which keeps the real
 * `location.search` free for the OAuth redirect callback (?code=...&state=...).
 */

const subscribe = (callback) => {
  addEventListener('hashchange', callback)
  return () => removeEventListener('hashchange', callback)
}

// "#/profile?actor=x" -> "/profile?actor=x"
const currentHash = () => '/' + location.hash.replace(/^#?\/?/, '')

// Path portion only, for route matching
const snapshotPath = () => currentHash().split('?')[0]
// Query portion only (without leading "?"), for useSearch / useSearchParams
const snapshotSearch = () => currentHash().split('?').slice(1).join('?')

export const navigate = (to, { state = null, replace = false } = {}) => {
  const oldURL = location.href
  const url = new URL(oldURL)
  url.hash = '/' + to.replace(/^\/?/, '')
  const newURL = url.href

  history[replace ? 'replaceState' : 'pushState'](state, '', newURL)

  // pushState/replaceState don't fire "hashchange", so dispatch it manually
  dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL }))
}

export const useHashLocation = () => [
  useSyncExternalStore(subscribe, snapshotPath, () => '/'),
  navigate,
]

useHashLocation.searchHook = () =>
  useSyncExternalStore(subscribe, snapshotSearch, () => '')

// Makes <Link> render real hrefs like "#/login" (works with open-in-new-tab)
useHashLocation.hrefs = (href) => '#' + href
