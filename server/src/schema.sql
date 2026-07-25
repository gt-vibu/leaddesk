-- LeadDesk Mini schema
-- Two tables: admin_users (authentication) and leads (public submissions).

CREATE TABLE IF NOT EXISTS admin_users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'lead_status') THEN
    CREATE TYPE lead_status AS ENUM ('new', 'contacted', 'closed');
  END IF;
END$$;

CREATE TABLE IF NOT EXISTS leads (
  id           SERIAL PRIMARY KEY,
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  budget_range TEXT NOT NULL,
  message      TEXT NOT NULL,
  status       lead_status NOT NULL DEFAULT 'new',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
-- Trigram-free search: case-insensitive LIKE on name/email is fine at this scale.
CREATE INDEX IF NOT EXISTS leads_name_lower_idx ON leads (lower(name));
CREATE INDEX IF NOT EXISTS leads_email_lower_idx ON leads (lower(email));
