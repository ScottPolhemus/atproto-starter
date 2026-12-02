# Custom Lexicons

This folder contains the [lexicon](https://atproto.com/specs/lexicon) definitions used by the app. Files are organized by NSID, so `us.polhem.atproto-starter.post` lives at `us/polhem/atproto-starter/post.json`.

Custom lexicons allow you to read and write new data types to users' AT Protocol PDS repositories. The starter app contains a simple "post" lexicon in the `us/polhem` folder.

Remember that all PDS data is public. Other ATProto apps can access all the data in a user's PDS repo, but will not necessarily display it unless they choose to support the specific lexicon. You can use a tool like [atproto-browser](https://atproto-browser.vercel.app/) to explore all the resources in your (or another user's) repository.

## Installed lexicons

The files under `app/` and `com/` are Bluesky's lexicons (e.g. `app.bsky.actor.getProfile`, plus everything it references). They are managed by the `lex` CLI from the [`@atproto/lex`](https://github.com/bluesky-social/atproto/tree/main/packages/lex/lex) package and tracked in the `lexicons.json` manifest at the project root. Don't edit them by hand.

Lexicons are published as `com.atproto.lexicon.schema` records in an AT Protocol repo. Normally `lex install` finds that repo with a DNS lookup, but `lexicons.json` lists `resolvers` that point straight at the repos instead, so installing only needs HTTPS:

- `us.polhem.*` (this app's lexicons) are read from this folder
- `app.bsky.*` come from Bluesky's lexicon repo (`did:plc:4v4y5r3lwsbtmsxhile2ljac`)
- `com.atproto.*` come from the AT Protocol lexicon repo (`did:plc:6msi3pj7krzih5qxqtryxlzw`)

To add another Bluesky lexicon, run e.g. `npx lex install app.bsky.feed.getAuthorFeed` and then `npm run build-lexicons`. To fetch the latest versions of everything, run `npm run update-lexicons`.

## Development

After modifying the app's lexicon definitions, run the following command:

```
npm run build-lexicons
```

The `build-lexicons` script (defined in package.json) uses the `lex` CLI to generate a TypeScript schema for each lexicon in `src/__generated__/lexicons`. Import a schema's default export and pass it to the `lexClient` (see `src/hooks/atproto.jsx`) to create, read, list, or delete records:

```js
import post from '../__generated__/lexicons/us/polhem/atproto-starter/post'

const { records } = await lexClient.list(post, { repo: 'polhem.us' })
```

The generated schemas also validate data. For example, `post.$validate(data)` throws an error if `data` doesn't match the lexicon.

If you add a new lexicon of your own, also add its NSID to the `lexicons` list in `lexicons.json`. Otherwise `lex install` will delete the file.
