# ENSight

## Local development

Use Node.js 22.5 or later. One command starts both the Vite app and its local SQLite API; no separate database command is needed:

```sh
npm install
npm run dev
```

The Vite server opens or creates `data/ensight.sqlite` at startup and prints a SQLite-ready message. Guides, categories, requests, feedback, and guide-open counts are stored in SQLite. Existing browser-stored records are imported once when the app first connects. The database is local to this machine and is excluded from Git. Set `ENSIGHT_DB_PATH` before `npm run dev` to use another database file.

`npm run build` creates the frontend bundle. Run it with `npm run preview` to use the SQLite API locally; serving the `dist` folder as static files alone does not provide database access.
