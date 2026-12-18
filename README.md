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
| Department Resources | Gives each department a browsable resource library in the Knowledge Hub for guides, work documents, PDFs, images, and videos. PDFs, images, and videos preview in the app; Word, Excel, and PowerPoint files can be downloaded or opened in their desktop apps. |
| Learning Paths | Reached from the Knowledge Hub; each topic opens a full department learning page with formatted text, inline PDF/image/video and Word (.docx) previews, expandable full-page previews, and download links for other Office documents. |
| Notice Hub | Shows department announcements before an optional post form, alongside a focused team chat. New relevant notices appear in a dismissible sign-in popup; administrators can delete notices. Team chat supports searchable published-guide references and image attachments. PostgreSQL mode polls for shared updates; local demo posts stay in browser storage. |
| Reference Assistant | Searches published ENSight guides and similar historical support tickets. Local mode uses clearly labeled sample tickets; PostgreSQL mode searches imported records. It does not send queries to an external AI service. |
| My Learning Workspace | Provides personal drafts, saved guide shortcuts, and collections. Drafts and saved references are stored in this browser under the signed-in username; they do not sync across devices. |
| Guide suggestions | Lets employees submit guide ideas for administrator review before publication. Suggestions are not sent to an external ticketing system. |
| Administration | Lets administrators create, edit, and archive guides; manage categories; and manage each department in one workspace with tabs for department details and resources. In Department details, administrators can add, edit, reorder, and delete learning pages, with a title, summary, and content. The page editor uploads videos, PDFs, Office documents, and images into the page’s main content box, separately from the department resource library. Word (.docx) files preview on the page; other Office formats remain downloadable. Drag pages by the handle to reorder them; keyboard users can focus a handle and press the up/down arrow keys. Page content supports paragraphs, headings (`#`, `##`, `###`), and bullet lists (`-`). Each department resource can include a description, a link, and up to 15 uploaded files, and can be assigned to a learning page. Deleting a department moves its guides, learning resources, and personal drafts to another department. |
| SOP management | Administrators can designate guides as SOPs, view saved versions, and resolve review requests. Changes to a guide in the same category flag tracked SOPs for review and appear in Notifications. |
| Guide Review | Lets administrators review, approve, or decline submitted guide suggestions. |
| Analytics | Reports guide adoption, all-time opens, department and category comparisons, feedback, requests, and guide-level details. Reports can be exported as CSV. |
| Settings | Offers the weekly digest, compact guide cards, global dark mode, and interface animation preferences. |

Resource and learning-page uploads support PDF, Word, Excel, and PowerPoint documents, PNG/JPG/WebP/GIF images, and MP4/WebM/MOV video. Each file is limited to 50 MB, with a 100 MB total per page or resource. Local demo files are stored in browser IndexedDB; PostgreSQL mode stores files in the database. Page attachments are shown inline in the learning page’s main content box, with an option to enlarge previews to full page. PDF, DOCX, image, and video files preview in the app; other Office formats remain downloadable. Department resources remain separate. Learning resources are managed as department content; they are not completion-tracked courses. The demo does not set or record learning progress. Guide-open analytics are all-time counts and do not include dated open events, so the app does not present them as time-series trends.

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

The Notice Hub and CaptENS sample ticket matches are demonstrations, not live operations or real SupportENS records. Notice Hub messages and announcements are local to the browser; chat images are stored in browser IndexedDB, and notice dismissals are remembered per demo username. The sample ticket IDs begin with `DEMO-SENS-` and have no external ticket links.

The default department spaces include Infrastructure, Assets, IT Service Delivery, Applications, and Training/ Testing department. Administrators can add departments and manage their details from **Administration → Manage departments**.

IT Service Delivery includes five editable demo learning pages and sample resources, including a printable PDF checklist, an editable Word handover template, and linked Microsoft Teams and Outlook videos. Existing untouched starter pages are upgraded to this demo content without replacing custom page or resource edits.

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
- App updates and resource details are saved to local storage; uploaded page and resource files, including Notice Hub chat images, are stored in browser IndexedDB.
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

### Notice Hub and ticket data

PostgreSQL mode stores notices, chat messages, uploaded chat images, SOP versions/review state, and imported support tickets in PostgreSQL. Notice and chat updates are polled every five seconds while the Notice Hub is open. Users can dismiss new-notice popups; administrators can permanently delete announcements. Team chat supports references to published guides and PNG, JPEG, WebP, or GIF image attachments up to 5 MB. The department selected in ENSight is used as a visibility filter; PostgreSQL accounts do not yet have trusted department membership, so this is not an authorization boundary. A production rollout should connect department scope to an authoritative identity source.

No SupportENS API or export has been provided, so ENSight does not connect to live SupportENS data. The authenticated, administrator-only `POST /api/support-tickets/import` endpoint is the adapter seam for a future connector or export job. Submit records in this normalized shape:

```json
{
  "tickets": [
    {
      "ticketId": "SUPPORT-1234",
      "department": "Infrastructure",
      "issue": "Short description of the incident",
      "troubleshooting": ["Step taken", "Another step taken"],
      "resolution": "How the incident was resolved",
      "referenceUrl": "https://support.example/tickets/1234"
    }
  ]
}
```

The importer accepts up to 1,000 records per request and upserts by `ticketId`. CaptENS searches the imported ticket records by relevance and shows their troubleshooting, resolution, and original reference when supplied. Map the real SupportENS export/API fields to this contract before importing production records; do not treat demo tickets as historical evidence.

Tracked SOP versions store a content snapshot and editor/date. A guide content or category change flags tracked SOPs in the same category; an administrator can inspect history and mark the review complete. “Suggest a Guide” is available in the main navigation and continues to use the existing review queue.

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
