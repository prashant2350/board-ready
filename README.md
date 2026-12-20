# BoardReady Class 10

Study tracker for CBSE Class 10 (2027 boards) with accounts and saved progress in MongoDB.

## Run it
1. Install Node 18+ and make a free MongoDB Atlas cluster (Database Access: add a user; Network Access: allow your IP, or 0.0.0.0/0 for hosting).
2. Copy `.env.example` to `.env` and fill in `MONGODB_URI` and a long random `JWT_SECRET`.
3. Add `GOOGLE_CLIENT_ID` (required: Google is the only sign-in). See the section below.
4. `npm install` then `npm start`
5. Open http://localhost:3000 (do not open `public/index.html` directly, because accounts need the server).

## How it works
- `public/index.html` is the whole frontend. Progress is cached in the browser and synced to MongoDB 0.7 seconds after each tick when logged in.
- `POST /api/auth/google` (sign in or sign up), `POST /api/login` (old accounts only, while `LEGACY_LOGIN=on`), `GET /api/me`, `PUT /api/progress`.
- Profile (login required): `PUT /api/profile` (name, school, board target %), `POST /api/profile/google` (connect Google to the signed-in account, which also removes its old password), `DELETE /api/account`. Sessions use a 60-day JWT.
- Signing in on a new device loads the saved progress. If the account is empty, any progress already ticked on that device is uploaded.

## Google sign-in setup
1. Go to https://console.cloud.google.com/apis/credentials, create a project, and configure the OAuth consent screen (External).
2. Create credentials, **OAuth client ID**, type **Web application**.
3. Under **Authorized JavaScript origins** add `http://localhost:3000` and your deployed URL (for example `https://boardready.onrender.com`). No redirect URI is needed.
4. Copy the client ID into `GOOGLE_CLIENT_ID` in `.env` (and in your host's environment variables).
5. While the consent screen is in "Testing" mode, only emails listed under Test users can sign in. Click **Publish app** when you are ready for everyone.

Notes: the server verifies Google's ID token itself. If someone signs in with Google using an email that already has a password account, the accounts are linked and the old password is removed (email signup is not email-verified, so this stops anyone squatting on an address). The user can set a new password from the Account page. A Google-only account cannot disconnect Google until it has a password.

## Deploy (Render, Railway, etc.)
Create a Node web service from this folder, build command `npm install`, start command `npm start`, and add `MONGODB_URI`, `JWT_SECRET` and `GOOGLE_CLIENT_ID` as environment variables.

## Things to check each year
- Exam dates (`SCHED`) and PDF links (`SYL`) are near the top of the script in `public/index.html`.

## Moving old email+password users to Google
1. Back up MongoDB first (Atlas: Backup or `mongodump`).
2. Deploy with `LEGACY_LOGIN=on`. Signed-in old users see a banner to connect Google; signed-out ones can use the 'older account' form once, or just continue with Google if the email matches.
3. When almost everyone has moved, set `LEGACY_LOGIN=off`.
4. Check who is left: `db.users.countDocuments({password:{$exists:true},googleId:{$exists:false}})`.
5. Finally remove leftover passwords: `db.users.updateMany({}, {$unset:{password:""}})`, then delete the `password` field and `required` rule from the schema and the old `/api/login` route.

## Privacy policy (needed for Google)
`public/privacy.html` is served at `/privacy.html`. Replace `YOUR-EMAIL@example.com` in it and in `public/terms.html` with your real contact email. Use `https://your-domain/terms.html` for the consent screen's Terms of service link. Use the same URL (`https://your-domain/privacy.html`) for the OAuth consent screen's Privacy policy link and keep the link in the site footer, because Google checks that both match and are on the same domain as your homepage.
## Admin website

Open `/admin` (for example `https://board-ready.onrender.com/admin`). Sign in with the ID and password you set in the `ADMIN_USER` and `ADMIN_PASSWORD` environment variables (use a long password). If either is empty, the admin site is off.
It shows every student, online status, progress per subject and chapter, and a live feed of what students do (logins, ticks, pages, timer, searches). Activity is deleted automatically after 90 days.

## Stopping the free Render server from sleeping

Render's free plan sleeps after 15 minutes without a request. Add a free uptime monitor that calls `https://YOUR-APP.onrender.com/healthz` every 5 minutes (UptimeRobot or cron-job.org). `/healthz` does not touch the database, so it is very light.
