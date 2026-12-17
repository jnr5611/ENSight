# ENSight

ENSight is a department-based learning and knowledge hub for ENS. Employees can find approved troubleshooting guides, department information, and learning resources; administrators can manage that content and review guide suggestions.

The app has two runtime modes:

- **Local demo mode** is the default when running the Vite development server. It needs no database and uses browser storage.
- **PostgreSQL mode** provides server-backed guides, requests, categories, and user accounts. It requires a configured PostgreSQL database.

## What ENSight includes

| Area | What it does |
| --- | --- |
| Overview | Shows department-specific guide recommendations and shortcuts. |
| Department Space | Presents a department’s overview, responsibilities, tools and environment, learning resources, and pages. |
| Knowledge Hub | Acts as the department’s knowledge home, with search, recommended guides, topic categories, learning paths, and an entry to the Reference Assistant. |
| Learning Paths | Reached from the Knowledge Hub; groups learning topics and department resources, which can be labeled by type, duration, and learning stage. |
| Reference Assistant | Searches the published ENSight guide collection for relevant help. It does not send queries to an external AI service. |
| My Learning Workspace | Provides personal drafts, saved guide shortcuts, and collections. Drafts and saved references are stored in this browser under the signed-in username; they do not sync across devices. |
| Guide suggestions | Lets employees submit guide ideas for administrator review before publication. Suggestions are not sent to an external ticketing system. |
| Administration | Lets administrators create, edit, and archive guides; manage categories; update department information and symbols; and manage learning resources. |
| Guide Review | Lets administrators review, approve, or decline submitted guide suggestions. |
| Analytics | Reports guide adoption, all-time opens, department and category comparisons, feedback, requests, and guide-level details. Reports can be exported as CSV. |
| Settings | Offers the weekly digest, compact guide cards, global dark mode, and interface animation preferences. |

Learning resources are managed as department content; they are not completion-tracked courses. The demo does not set or record learning progress. Guide-open analytics are all-time counts and do not include dated open events, so the app does not present them as time-series trends.

## Accounts and roles

### Local demo accounts

The local demo accepts these usernames without checking a password:

| Username | Role / department |
| --- | --- |
| `admin` | Administrator |
| `user1` | Infrastructure |
| `user2` | Assets |
| `user3` | IT Service Delivery |
| `user4` | Applications |

There is no `user5` account. Demo employees stay in their assigned department; the administrator can switch departments. Demo changes are stored in the current browser and do not reach PostgreSQL. They are not shared with other browsers or devices.

### PostgreSQL accounts

PostgreSQL mode has no built-in demo credentials. Bootstrap an administrator using `ENSIGHT_ADMIN_USERNAME` and `ENSIGHT_ADMIN_PASSWORD`, then use **Settings → Account management** to create employee or additional administrator accounts. Passwords must be between 12 and 256 characters. Passwords are stored as salted scrypt hashes; sessions use expiring, HttpOnly cookies.

## Run the local demo

### Requirements

- Node.js **22.12 or later**
- npm

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). In development, local demo mode is enabled by default and the PostgreSQL API is disabled.

The development and preview scripts use port `3000` with `--strictPort`. If the port is already in use, stop the other server or change the port in the relevant `package.json` script before starting ENSight.

### Local demo behavior

- No PostgreSQL connection or real account authentication is used.
- Updates are saved to the browser’s local storage.
- Clearing that browser’s site data removes its locally saved demo state.
- Employee demo accounts cannot switch away from their assigned department.
- Learning progress is not set or tracked.
- Preferences, including dark mode, are stored in the browser.

## Run with PostgreSQL

1. Copy the example environment file:

   ```sh
   cp .env.example .env
   ```

2. Set the following values in `.env`:

   ```dotenv
   VITE_ENSIGHT_LOCAL_DEMO=false
   DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
   ENSIGHT_ADMIN_USERNAME=your-admin-name
   ENSIGHT_ADMIN_PASSWORD=use-a-unique-password-of-at-least-12-characters
   ```

   `DATABASE_URL` can also be supplied as `ENSIGHT_DATABASE_URL`. Set both admin variables together or leave both unset if an administrator already exists in the database. The database must be reachable by the application.

3. Start the server:

   ```sh
   npm run dev
   ```

The PostgreSQL API and required schema are initialized by the Vite server. The configured administrator is bootstrapped at startup. If PostgreSQL is unavailable or the connection settings are missing, API requests return an explicit service-unavailable error; check the server output and database configuration.

Keep `.env` private. Do not commit database URLs, passwords, or other credentials. `.env.example` contains placeholders only.

## Build and preview

Build the frontend bundle:

```sh
npm run build
```

Run the Vite preview server:

```sh
npm run preview
```

Preview mode attaches the PostgreSQL API and therefore requires a configured, reachable database. Serving the generated `dist` directory as static files alone is not a complete deployment: the application also needs its `/api` endpoints. Use a server/deployment setup that provides those endpoints and protects the database credentials.

## Import an existing SQLite database

To migrate a previous local SQLite database into PostgreSQL, configure the PostgreSQL connection in `.env` and run:

```sh
npm run db:import-sqlite
```

By default, the importer reads `data/ensight.sqlite`. To use another file, either set `ENSIGHT_SQLITE_IMPORT_PATH` or pass a path:

```sh
npm run db:import-sqlite -- /path/to/ensight.sqlite
```

The importer reads the SQLite source in read-only mode and refuses to overwrite existing ENSight PostgreSQL data. Back up the source database first. For an existing SQLite database, import it into an empty PostgreSQL database before initializing the app with administrator sign-in.

## Project layout

```text
index.html                       Main page shell
src/main.js                      Application views, interactions, and data handling
src/styles.css                   Responsive interface and themes
server/postgres-api.js           PostgreSQL API, schema, and authentication
vite.config.js                   Vite configuration and API middleware
scripts/import-sqlite-to-postgres.js
                                 SQLite-to-PostgreSQL importer
```

## Scope and limitations

- ENSight is a learning and knowledge hub, not a replacement for an external IT ticketing system.
- The Reference Assistant matches queries against ENSight’s published guide content; it is not a general-purpose chatbot.
- Learning resources can be organized and displayed by department, but the demo does not track completion or progress.
- Local demo data and browser preferences are local to the browser profile. Personal drafts and saved guide references are browser-local, keyed by username, and are not synced across devices. PostgreSQL mode is required for server-backed shared content and accounts.
