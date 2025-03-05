// Parse AT Protocol URI and return component parts (repo, collection, & rkey)
export function parseAtProtoUri(uri) {
  const [repo, collection, rkey] = uri.replace('at://', '').split('/')

  return { repo, collection, rkey }
}