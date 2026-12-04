# Weekly Football — starter prototype

A mobile-first Next.js prototype for a private weekly football match hub.

## Current preview features
- Match score buttons for two configurable team labels (edit the `home` and `away` initial values in `app/page.tsx` for now).
- Manual match-clock timestamp attached to goal events.
- Match notes with local posting time.
- YouTube URL preview.
- Responsive dark matchday interface.

**Important:** this is a front-end prototype. Data is held in browser memory and resets on refresh. It is not yet password-protected, multi-user, persistent, or production-secure.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` when Supabase is configured.
4. Run `npm run dev` and open `http://localhost:3000`.

## Planned production stages
1. Supabase schema, realtime updates and row-level security.
2. Server-side shared-password gate and separate admin session/permissions. Never put passwords or service-role keys in browser code.
3. Admin match/team/player management.
4. Persist goal events and notes; allow correcting/deleting events with admin permissions.
5. YouTube IFrame API integration so goal markers seek to the matching video time. Since footage is uploaded after the game, record match-clock times during play, then associate video timestamps when reviewing the footage.
6. Azure App Service deployment, environment variables, HTTPS and custom domain.

## Azure deployment target
Use Azure App Service (Linux) with a Node.js runtime and deploy the Next.js production build. Configure environment variables in App Service Configuration, not in source control. Supabase remains the managed database/realtime service unless you prefer Azure Database for PostgreSQL.
