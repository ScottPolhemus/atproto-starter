# Custom Lexicons

This folder contains [lexicon](https://atproto.com/specs/lexicon) definitions for resources controlled by the app.

Custom lexicons allow you to read and write new data types to users' AT Protocol PDS repositories. The starter app contains a simple "post" lexicon.

Remember that all PDS data is public. Other ATProto apps can access all the data in a user's PDS repo, but will not necessarily display it unless they choose to support the specific lexicon. You can use a tool like [atproto-browser](https://atproto-browser.vercel.app/) to explore all the resources in your (or another user's) repository.

## Development

After modifying the lexicon definitions, run the following command:

```
npm run build-lexicons
```

The `build-lexicons` script (defined in package.json) uses the `lex` CLI from the [`@atproto/lex`](https://github.com/bluesky-social/atproto/tree/main/packages/lex/lex) package to generate a TypeScript schema for each lexicon in `src/lexicons`. Import a schema's default export and pass it to the `lexClient` (see `src/hooks/atproto.jsx`) to create, read, list, or delete records:

```js
import post from '../lexicons/us/polhem/atproto-starter/post'

const { records } = await lexClient.list(post, { repo: 'polhem.us' })
```

The generated schemas also validate data. For example, `post.$validate(data)` throws an error if `data` doesn't match the lexicon.
