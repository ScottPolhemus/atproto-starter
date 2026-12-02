# AT Protocol Starter

This project contains a starter single-page web app (SPA) for building with AT Protocol, remixed from the [Glitch Hello React](https://github.com/glitchdotcom/glitch-hello-react) project template. If you're just getting started with React development, I'd suggest familiarizing yourself with that project first.

AT Protocol is the open-source, decentralized networking technology built by [Bluesky](https://bsky.social) which powers their social app. Check out the [official website](https://atproto.com/) to learn more.

For simple apps, AT Protocol's open architecture can be used in place of a traditional backend service. User authentication is handled by the user's host (typically Bluesky) using [OAuth](https://atproto.com/specs/oauth), and arbitrary data can be stored in the user's [personal data repository](https://atproto.com/guides/data-repos).

Keep in mind that all data in a user's repo is publicly accessible.

## What's included?

The app demonstrates usage of the `@atproto/browser-oauth-client` package for authentication, the `@atproto/api` package for reading & writing user data via AT Protocol, and the `@atproto/lex-cli` package for generating an API client to handle your own custom data types.

### User Authentication with OAuth

The BrowserOAuthClient is initialized in the OAuthProvider component in `src/hooks/oauth.jsx`. This client handles the OAuth login flow and persists session data in the browser.

ATProto's OAuth implementation requires a metadata file to be served as JSON from the host website which contains configuration details for the app. In this project, this is accomplished using a custom Vite plugin which can be found in `vite.config.js`.

### AT Protocol APIs

The ATProto API Agent is initialized in the ATProtoProvider component in `src/hooks/atproto.jsx` and exposed to components as the `agent` context value. This agent handles accessing and manipulating resources from AT Protocol PDS repos using API methods under the `com.atproto` or `app.bsky` namespaces.

You can also define custom lexicons and use them through a similar API client interface. This is initialized in the ATProtoProvider and exposed as the `atProtoStarter` context value.

### Custom Lexicons

The `lexicons` top-level folder contains JSON files defining new lexicons, i.e. custom data types. See additional info in the `lexicons/LEXICONS-README.md` file.

## What's NOT included?

This project has no way of listening to the AT Protocol "firehose" to monitor for new records from other users across the network. This is beyond the scope of a client-only SPA. Apps that need to handle network-wide data (for generating feeds, etc.) would typically require their own backend service with a dedicated database.

## Thanks!

Did you find this project useful? Hit me up on Bluesky at [@polhem.us](https://bsky.app/profile/polhem.us) and let me know!
