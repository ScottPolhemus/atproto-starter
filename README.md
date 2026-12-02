# AT Protocol Starter

This project contains a starter single-page web app (SPA) for building with AT Protocol, remixed from the [Glitch Hello React](https://github.com/glitchdotcom/glitch-hello-react) project template. If you're just getting started with React development, I'd suggest familiarizing yourself with that project first.

AT Protocol is the open-source, decentralized networking technology built by [Bluesky](https://bsky.social) which powers their social app. Check out the [official website](https://atproto.com/) to learn more.

For simple apps, AT Protocol's open architecture can be used in place of a traditional backend service. User authentication is handled by the user's host (typically Bluesky) using [OAuth](https://atproto.com/specs/oauth), and arbitrary data can be stored in the user's [personal data repository](https://atproto.com/guides/data-repos).

Keep in mind that all data in a user's repo is publicly accessible.

## What's included?

The app demonstrates usage of the `@atproto/oauth-client-browser` package for authentication, and the `@atproto/lex` package for generating type-safe schemas from lexicons and using them to call Bluesky APIs and read & write records with your own custom data types.

### User Authentication with OAuth

The BrowserOAuthClient is initialized in the OAuthProvider component in `src/hooks/oauth.jsx`. This client handles the OAuth login flow and persists session data in the browser.

ATProto's OAuth implementation requires a metadata file to be served as JSON from the host website which contains configuration details for the app. In this project, this is accomplished using a custom Vite plugin which can be found in `vite.config.js`.

### AT Protocol APIs

Two `Client` instances from `@atproto/lex` are created in the ATProtoProvider component in `src/hooks/atproto.jsx`. You pass each client a generated lexicon schema that describes the API method or record type you want to use.

`bskyClient` calls Bluesky APIs, such as fetching a user's profile:

```js
import getProfile from '../__generated__/lexicons/app/bsky/actor/getProfile'

const profile = await bskyClient.call(getProfile, { actor: 'polhem.us' })
```

`lexClient` reads & writes records in users' repos using the app's own lexicons:

```js
import { l } from '@atproto/lex'
import post from '../__generated__/lexicons/us/polhem/atproto-starter/post'

await lexClient.create(post, { content: 'Hello!', createdAt: l.currentDatetimeString() })
await lexClient.get(post, { repo: 'polhem.us', rkey: '3lhbmvufpft2h' })
await lexClient.list(post, { repo: 'polhem.us' })
await lexClient.delete(post, { repo: 'polhem.us', rkey: '3lhbmvufpft2h' })
```

Responses are checked against the lexicons, so your code can trust their shape.

### Lexicons

The `lexicons` top-level folder contains the JSON lexicon files the app uses: the app's own custom data types (under `lexicons/us/polhem`) and the Bluesky lexicons it depends on (under `lexicons/app` and `lexicons/com`). The `lex build` command turns them into TypeScript schemas in `src/__generated__/lexicons` (not committed to git; regenerated automatically when you run `npm start` or `npm run build`). See additional info in the `lexicons/LEXICONS-README.md` file.

## What's NOT included?

This project has no way of listening to the AT Protocol "firehose" to monitor for new records from other users across the network. This is beyond the scope of a client-only SPA. Apps that need to handle network-wide data (for generating feeds, etc.) would typically require their own backend service with a dedicated database.

## Thanks!

Did you find this project useful? Hit me up on Bluesky at [@polhem.us](https://bsky.app/profile/polhem.us) and let me know!
