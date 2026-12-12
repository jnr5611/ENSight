# ENSight

## Local development

Use Node.js 22.12 or later and a PostgreSQL database. Copy `.env.example` to `.env`, then set the connection URL and a unique bootstrap admin username/password (at least 12 characters). The Vite server also runs the API:

```sh
npm install
cp .env.example .env
# edit .env with your PostgreSQL URL and bootstrap admin credentials
npm run dev
```

`ENSIGHT_DATABASE_URL` is also accepted instead of `DATABASE_URL`. The database schema is created automatically. The configured admin account is bootstrapped on startup; administrators can create employee or additional admin accounts from **Settings → Account management**. Passwords are stored as salted scrypt hashes, and sign-in sessions use expiring, HttpOnly cookies. Never commit database URLs or credentials.

### Local demo accounts

These public demo credentials are for local testing only. Do not use them on a hosted or production system.

| Role | Username | Password | Setup |
| --- | --- | --- | --- |
| Administrator | `admin` | `EnsightAdmin2026!` | Set these as `ENSIGHT_ADMIN_USERNAME` and `ENSIGHT_ADMIN_PASSWORD` in `.env`. |
| Employee | `employee` | `EnsightUser2026!` | After signing in as admin, create this account in **Settings → Account management**. |

Change both passwords before deploying the app anywhere accessible to others.

The first admin sign-in initializes the guide library. Existing browser-stored records are imported once after that sign-in. To preserve records from the previous local SQLite database, back it up and import it into an empty PostgreSQL database before starting the app:

```sh
npm run db:import-sqlite
```

By default this reads `data/ensight.sqlite`; set `ENSIGHT_SQLITE_IMPORT_PATH` or pass a file path to import another backup. The import is read-only on the SQLite file and refuses to overwrite PostgreSQL app data.

`npm run build` creates the frontend bundle. Run it with `npm run preview` to use the PostgreSQL API; serving the `dist` folder as static files alone does not provide database access.
