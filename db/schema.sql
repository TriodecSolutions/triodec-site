-- Anonymous visitor journeys for the Triodec marketing site.
-- Run this on a non-production database for local and Preview testing.
-- Do not point local development at the Production database.

CREATE TABLE IF NOT EXISTS visitors (
  id uuid PRIMARY KEY,
  first_seen_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY,
  visitor_id uuid NOT NULL REFERENCES visitors (id),
  started_at timestamptz NOT NULL DEFAULT now(),
  last_activity_at timestamptz NOT NULL DEFAULT now(),
  landing_path text NOT NULL,
  source text NOT NULL,
  referrer_host text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  browser text,
  device text
);

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY,
  visitor_id uuid NOT NULL REFERENCES visitors (id),
  session_id uuid REFERENCES sessions (id),
  type text NOT NULL CHECK (type IN ('session_started', 'page_viewed', 'consent_updated')),
  path text,
  analytics_consent boolean NOT NULL,
  consent_version text NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sessions_visitor_id_idx ON sessions (visitor_id);
CREATE INDEX IF NOT EXISTS sessions_last_activity_at_idx ON sessions (last_activity_at);
CREATE INDEX IF NOT EXISTS events_visitor_id_idx ON events (visitor_id);
CREATE INDEX IF NOT EXISTS events_session_id_idx ON events (session_id);
CREATE INDEX IF NOT EXISTS events_occurred_at_idx ON events (occurred_at);

-- Retention: 13 months. Run by hand. A scheduled job can replace this later.
-- Delete children before parents.

-- DELETE FROM events WHERE occurred_at < now() - interval '13 months';
-- DELETE FROM sessions
--   WHERE last_activity_at < now() - interval '13 months'
--     AND id NOT IN (SELECT session_id FROM events WHERE session_id IS NOT NULL);
-- DELETE FROM visitors
--   WHERE first_seen_at < now() - interval '13 months'
--     AND id NOT IN (SELECT visitor_id FROM sessions)
--     AND id NOT IN (SELECT visitor_id FROM events);
