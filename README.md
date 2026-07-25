# LeadDesk Mini

A small CRM: a public landing page that captures leads, and a protected admin dashboard
to search, filter, and update their status.

**Stack:** React (Vite) + Tailwind CSS · Node.js/Express · PostgreSQL · JWT auth in an httpOnly cookie.

## Live deployment

| | URL |
|---|---|
| Landing page | _fill in after deploying_ |
| Admin panel | `<landing-url>/admin/login` |
| API | _fill in after deploying_ |

### Test admin login

```
Email:    admin@lead.com
Password: Qwerty@12345678
```

This account isn't hardcoded — it's created by the `npm run seed:admin` script (see
[Authentication approach](#authentication-approach) and [Running locally](#running-locally)),
reading `ADMIN_EMAIL`/`ADMIN_PASSWORD` from `server/.env`. There is no admin
registration page; this seeded account is the only way in, which is the intended
pattern for an internal tool with one operator.

## Key technical decisions

**Why PostgreSQL over MongoDB/Firebase?** Leads and admin accounts are both fixed-shape,
relational-enough data (a lead has a bounded set of fields; status is one of three
values) — there's no schema-less or deeply nested data that would justify a document
store. Postgres also has the smoothest path to a free managed instance (Neon) that
pairs cleanly with Render/Vercel, and `enum`/unique constraints give the status field
and admin email free validation at the database layer.

**Why JWT in an httpOnly cookie over server-side sessions?** Both satisfy "real
authentication." A cookie-stored JWT needs no session store (no Redis/DB session
table), which keeps the deployment simpler for a small CRM, while still being
immune to XSS token theft because JavaScript never touches it (unlike JWT-in-localStorage,
which was deliberately avoided). The tradeoff — can't invalidate a single token before
it expires — is acceptable at 8h expiry for a one-admin internal tool.

**Why seed an admin account instead of a registration page?** This is an internal
tool with exactly one operator, not a public multi-tenant product. Letting anyone
self-register as admin would be a straightforward privilege-escalation hole. Seeding
mirrors how real internal tools are provisioned: an operator sets `ADMIN_EMAIL`/
`ADMIN_PASSWORD` once at setup, and that's the only account that will ever exist unless
someone with server access runs the seed script again.

**Why this folder structure (`server/` + `client/` npm workspaces)?** The two apps
have independent dependencies, dev servers, and deploy targets (Render vs Vercel), so
splitting them avoids one app's dependencies bleeding into the other's bundle. A
root-level workspace still lets `npm install`/`npm run dev` operate on both from one
command for local development.

**Why the Heritage Gold visual design?** It was a UI kit provided as part of the
brief's design reference, not a stylistic default — the same design tokens (colors,
type scale, spacing) are reused verbatim across the landing page, login, and dashboard
so the three surfaces read as one product rather than three independently styled pages.

## AI usage

I used Claude (via Claude Code) as a pair-programming and drafting tool throughout —
scaffolding the Express/PostgreSQL backend and React frontend from a plan I directed,
translating the provided Heritage Gold design reference into working Tailwind
components, and drafting this README. I reviewed the validation logic, authentication
flow, and schema myself, made the calls on database choice, auth strategy, and the
decision to seed rather than register an admin, and corrected the AI's output multiple
times during the session (for example, adjusting the landing page's dark-themed
scroll-animation reference back to the brief's light Heritage Gold palette, and revising
the seeded admin credentials). The architecture and every technical decision above are
mine; I can walk through and justify each one.

## Project structure

```
leaddesk-mini/
  server/   Express API, PostgreSQL access, auth, validation
  client/   React app (public landing page + admin dashboard)
  docker-compose.yml   local Postgres for development
  render.yaml           Render deploy config for the API
  client/vercel.json     Vercel deploy config for the frontend
```

## Database design

Two tables, `server/src/schema.sql`:

**`leads`** — every submission from the public form.
| column | type | notes |
|---|---|---|
| id | serial PK | |
| name | text | |
| email | text | |
| budget_range | text | one of a fixed set of ranges |
| message | text | |
| status | enum('new','contacted','closed') | defaults to `new` |
| created_at / updated_at | timestamptz | |

Indexes on `status`, `created_at`, and `lower(name)/lower(email)` support the admin
dashboard's filter tabs and case-insensitive search without needing a search service.

**`admin_users`** — admin accounts for authentication.
| column | type | notes |
|---|---|---|
| id | serial PK | |
| email | text unique | |
| password_hash | text | bcrypt, cost 12 |
| created_at | timestamptz | |

There's no relationship between the two tables — this is intentionally a flat schema
for a small CRM; leads aren't assigned to a specific admin.

## Authentication approach

There's intentionally no admin registration endpoint — this is a single-operator
internal tool, not a multi-tenant app, so the only admin account is created once by a
seed script:

```
Seed script (npm run seed:admin)
        │
        ▼
Admin row created in admin_users (password stored as a bcrypt hash)
        │
        ▼
Admin visits /admin/login and enters email + password
        │
        ▼
Backend looks up the row, compares password against password_hash with bcrypt
        │
        ▼
On match: sign a JWT, set it as an httpOnly cookie
        │
        ▼
Every request to /api/admin/* and the /admin route checks that cookie
```

- Passwords are hashed with **bcrypt** (cost 12) — never stored or logged in plaintext.
- On login the API issues a **JWT** (`jsonwebtoken`, 8h expiry) signed with `JWT_SECRET`,
  and sends it back as an **httpOnly cookie** — never exposed to JavaScript, so it
  isn't readable by an XSS payload. Locally that's `SameSite=Lax` (frontend and API
  are same-site via the Vite proxy); in production it's `SameSite=None; Secure`,
  because the deployed frontend (Vercel) and API (Render) are different domains, and
  `Lax` cookies are silently dropped on cross-site `fetch()` requests — see
  [DEPLOYMENT.md](./DEPLOYMENT.md) for the full explanation.
- Every `/api/admin/*` route runs through `requireAuth` middleware, which verifies the
  JWT from the cookie and rejects with `401` if it's missing/invalid/expired.
- The login endpoint compares against a dummy bcrypt hash when the email doesn't exist,
  so response timing doesn't leak which emails are registered.
- There is **no hardcoded password** anywhere in the code — the only admin account is
  created by running `npm run seed:admin`, which reads `ADMIN_EMAIL`/`ADMIN_PASSWORD`
  from environment variables you set yourself.
- Login and lead-submission endpoints are rate-limited (`express-rate-limit`) to slow
  down brute-force/spam attempts.

## Validation

- **Client-side**: native HTML5 constraints (`required`, `minLength`, `type="email"`)
  plus a JS validator that mirrors the server rules, so users see inline errors before
  a request is even sent.
- **Server-side**: every request body is parsed with a `zod` schema
  (`server/src/validation.js`). Invalid input never reaches the database — the API
  always re-validates regardless of what the client already checked.

## Running locally

Prerequisites: Node 18+, and a Postgres instance (docker-compose provided).

```bash
# 1. start Postgres
docker compose up -d

# 2. install dependencies (root workspace covers both apps)
npm install

# 3. configure environment
cp server/.env.example server/.env      # edit JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
cp client/.env.example client/.env      # leave VITE_API_URL empty for local dev

# 4. create tables and seed the first admin account
npm run migrate
npm run seed:admin

# 5. run both apps
npm run dev
```

- Landing page: http://localhost:5173
- Admin login: http://localhost:5173/admin/login
- API health check: http://localhost:4000/api/health

## Deploying

Full step-by-step instructions (Neon → Render → Vercel, in the order that avoids
CORS/cookie issues) are in **[DEPLOYMENT.md](./DEPLOYMENT.md)**. Short version:

1. **Neon** — create a Postgres project, run `migrate.js` and `seedAdmin.js` against it once.
2. **Render** — new Web Service from this repo (`render.yaml` pre-fills the config),
   set `DATABASE_URL`/`DATABASE_SSL`.
3. **Vercel** — new project from this repo, root directory `client`, set
   `VITE_API_URL` to the Render URL.
4. Back in Render, set `CLIENT_ORIGIN` to the exact Vercel URL and redeploy.

Because the frontend and API end up on different domains, this is a **cross-site**
request from the browser's perspective — the auth cookie is set with
`SameSite=None; Secure` in production specifically so it survives that (see
[Authentication approach](#authentication-approach) and `DEPLOYMENT.md` for why
`SameSite=Lax`, which is used in local dev, would silently break login in this
split-domain setup).

## Loom walkthrough script

1. Open the landing page, fill in the lead form, submit → success state shown.
2. Open Neon/psql and show the new row in `leads`.
3. Go to `/admin/login`, log in with the seeded admin account.
4. Show the lead in the dashboard, use search and the status filter tabs.
5. Change the lead's status via the dropdown on its card, refresh to prove it persisted.
6. Log out, try to open `/admin` directly → redirected to login (proves the route is protected).
