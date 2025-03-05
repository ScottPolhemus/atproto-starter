# Custom Lexicons

This folder contains [lexicon](https://atproto.com/specs/lexicon) definitions for resources controlled by the app.

Custom lexicons allow you to read and write new data types to users' AT Protocol PDS repositories. The starter app contains a simple "post" lexicon.

Remember that all PDS data is public. Other ATProto apps can access all the data in a user's PDS repo, but will not necessarily display it unless they choose to support the specific lexicon. You can use a tool like [atproto-browser](https://atproto-browser.vercel.app/) to explore all the resources in your (or another user's) repository.

## Development

After modifying the lexicon definitions, open a __terminal__ and run the following command:

```
npm run build-lexicons && refresh
```

- The `build-lexicons` script (defined in package.json) uses the `lex` cli tool to generate an API client for handling the app's custom resources.
- The `refresh` command instructs Glitch to refresh the project editor to reflect newly-generated files.