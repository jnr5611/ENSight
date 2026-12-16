# ENSight

## Local development

Use Node.js 22.12 or later. By default, `npm run dev` starts ENSight in local demo mode and does not require PostgreSQL:

```sh
npm install
npm run dev
```

The local demo sign-in accepts `admin` for administration, `user1` for Infrastructure, `user2` for Assets, `user3` for IT Service Delivery, and `user4` for Applications. There is no `user5` account. Passwords are not checked. Each department user is kept in their assigned department; only `admin` can switch departments. Demo learning progress is not set or tracked. Admin has quick actions for guides, departments, and review; the full guide and category lists stay collapsed until needed. Changes are saved in that browser's local storage and do not reach the ENS database. The mode is enabled only by Vite's development server and is clearly labelled in the interface.

To develop against PostgreSQL instead, set `VITE_ENSIGHT_LOCAL_DEMO=false` in `.env`, configure a database connection URL and bootstrap admin credentials, then restart Vite:

```sh
cp .env.example .env
# set VITE_ENSIGHT_LOCAL_DEMO=false and configure the database credentials
npm run dev
```

`ENSIGHT_DATABASE_URL` is also accepted instead of `DATABASE_URL`. The database schema is created automatically. The configured admin account is bootstrapped on startup; administrators can create employee or additional admin accounts from **Settings → Account management**. Passwords are stored as salted scrypt hashes, and sign-in sessions use expiring, HttpOnly cookies. Never commit database URLs or credentials.

### Account provisioning

For PostgreSQL-backed deployments there are no built-in or shared credentials. Set a unique administrator username and password in your ignored local `.env` file using `ENSIGHT_ADMIN_USERNAME` and `ENSIGHT_ADMIN_PASSWORD`. After signing in, administrators can create employee accounts in **Settings → Account management**. Never put passwords in documentation, source control, or shared chat.

This version uses app-managed username/password accounts. Microsoft Entra single sign-on is not configured in this branding-focused update.

The first admin sign-in initializes the guide library. Existing browser-stored records are imported once after that sign-in. To preserve records from the previous local SQLite database, back it up and import it into an empty PostgreSQL database before starting the app:

```sh
npm run db:import-sqlite
```

By default this reads `data/ensight.sqlite`; set `ENSIGHT_SQLITE_IMPORT_PATH` or pass a file path to import another backup. The import is read-only on the SQLite file and refuses to overwrite PostgreSQL app data.

`npm run build` creates the frontend bundle. Run it with `npm run preview` and a configured PostgreSQL database to use the database-backed app; serving the `dist` folder as static files alone does not provide database access.
