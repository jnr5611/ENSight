# ENSight

## Local development

Use Node.js 22.5 or later:

```sh
npm install
npm run dev
```

The Vite server provides the local SQLite API and creates `data/ensight.sqlite` on first use. Guides, categories, requests, feedback, and guide-open counts are stored in SQLite. Existing browser-stored records are imported once when the app first connects. The database is local to this machine and is excluded from Git.

`npm run build` creates the frontend bundle. Run it with `npm run preview` to use the SQLite API locally; serving the `dist` folder as static files alone does not provide database access.
