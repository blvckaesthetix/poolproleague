
  # Premium Tournament Website Design

  This is a code bundle for Premium Tournament Website Design. The original project is available at https://www.figma.com/design/4B6KE4XMxN7S3nDGlSQfSs/Premium-Tournament-Website-Design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Admin Panel (Wiring & Usage) ✅

  The admin UI has been wired to server endpoints for brackets, leaderboard, registrations, and settings. Quick notes:

  - **Admin access is temporarily hidden in the app UI**. The admin UI and endpoints remain in the codebase, but the in-app access button and keyboard toggle have been removed; re-enable when you want to expose admin controls again. (No auth is enforced yet.)
  - Backend functions are available under the Supabase functions path and include:
    - `GET /make-server-69541524/bracket/:tournamentId` - fetch bracket
    - `POST /make-server-69541524/match/update` - update match result
    - `GET /make-server-69541524/leaderboard` - get winners
    - `POST /make-server-69541524/leaderboard/add` - add winner
    - `GET /make-server-69541524/registrations` - get registrations
    - `DELETE /make-server-69541524/registrations/:id` - delete registration
    - `GET /make-server-69541524/settings` - get settings (with sensible defaults)
    - `POST /make-server-69541524/settings` - save settings
  - Client API helpers live in `src/utils/api.ts` and are used by admin components to persist changes.

  Note: A couple of small test entries were added during manual smoke tests. The UI now filters out common test artifacts (entries with "Test" or "CI Tester") so the admin views remain clean. To permanently remove those entries deploy the functions and run `node scripts/cleanup-leaderboard.js`.

Clean Slate: I removed all local/dummy data from the admin UI and replaced it with empty placeholders where appropriate (brackets, tournaments, leaderboard, recent registrations, settings). This makes the app ready for you to add real data manually without seeded content.

Next recommended step: add authentication and role-based checks (Supabase Auth or similar) and protect admin endpoints.

Note on manual testing / local functions:
- Some admin endpoints (registrations, settings) are not deployed on the remote functions environment and will return 404 until deployed.
- To run the functions locally you can install Deno and run: `deno run --allow-net --allow-env --allow-read supabase/functions/server/index.tsx` from the repository root.
- Alternatively deploy the functions to Supabase so the full admin UI works against the hosted endpoints.
  