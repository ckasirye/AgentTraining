# Agent Training Needs Assessment

A responsive, anonymous survey for collecting agents' training priorities, confidence levels, preferred learning formats, and practical barriers. The Next.js app saves completed responses to PostgreSQL through Neon.

## Run locally

1. Install the dependencies with `npm ci`.
2. Create a `.env.local` file in the project root and set `DATABASE_URL` to your Neon PostgreSQL connection string.
3. Run the SQL in [db/schema.sql](db/schema.sql) against that database. This creates the `agent_training_needs_responses` table and indexes; it does not delete the old team feedback table or its records.
4. Start the development server with `npm run dev`, then open `http://localhost:3000`.

Run `npm run db:check` to verify that Next.js loads `DATABASE_URL`, the database is reachable, and the survey table exists. The check never prints the connection string.

Do not commit `.env.local` or expose the database connection string in client-side code.

## Stored response fields

Each completed submission is one row in `agent_training_needs_responses`. The table stores an optional broad role/team, time in role, confidence level, selected training topics, a specific skill gap, primary learning goal, preferred learning formats and delivery details, barriers, desired outcome, and optional comments. Multi-select answers are stored as PostgreSQL `jsonb` arrays. A submission timestamp is added automatically.

The form does not ask for a name or email. If you deploy this as a public form, consider adding rate limiting or bot protection appropriate to your hosting platform.

## Commands

- `npm run dev` — start the local development server
- `npm run lint` — run ESLint
- `npm run build` — create a production build
