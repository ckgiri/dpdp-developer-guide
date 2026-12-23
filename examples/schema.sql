-- DPDP starter schema: notices, consent, requests and vendors.
-- Written for SQLite. For Postgres: use BIGINT GENERATED ALWAYS AS IDENTITY
-- and TIMESTAMPTZ, turn the triggers into trigger functions, and REVOKE
-- UPDATE and DELETE on notices and consent_events from the app's role.

-- One row per version and language. Frozen once published (Section 6(10)).
CREATE TABLE notices (
  id           INTEGER PRIMARY KEY,
  version      TEXT NOT NULL,
  language     TEXT NOT NULL,
  body         TEXT NOT NULL,
  published_at TEXT NOT NULL,
  UNIQUE (version, language)
);

CREATE TRIGGER notices_no_update BEFORE UPDATE ON notices
BEGIN SELECT RAISE(ABORT, 'Notices are frozen. Publish a new version.'); END;

CREATE TRIGGER notices_no_delete BEFORE DELETE ON notices
BEGIN SELECT RAISE(ABORT, 'Notices are evidence and cannot be deleted.'); END;

-- One row each time someone gives or withdraws consent.
CREATE TABLE consent_events (
  id        INTEGER PRIMARY KEY,
  user_id   TEXT NOT NULL,
  purpose   TEXT NOT NULL,
  action    TEXT NOT NULL CHECK (action IN ('given', 'withdrawn')),
  notice_id INTEGER REFERENCES notices (id),
  at        TEXT NOT NULL,
  -- You cannot record a yes without recording what the person was shown.
  CHECK (action = 'withdrawn' OR notice_id IS NOT NULL)
);

CREATE INDEX consent_latest ON consent_events (user_id, purpose, id);

CREATE TRIGGER consent_no_update BEFORE UPDATE ON consent_events
BEGIN SELECT RAISE(ABORT, 'Add a new event instead.'); END;

-- When the retention period ends, erase through a separate, logged job that
-- drops and recreates this trigger. The app itself should never delete here.
CREATE TRIGGER consent_no_delete BEFORE DELETE ON consent_events
BEGIN SELECT RAISE(ABORT, 'Consent events are evidence.'); END;

-- What each person currently agrees to: the latest event wins.
CREATE VIEW current_consent AS
SELECT user_id, purpose, action = 'given' AS allowed, at
FROM consent_events e
WHERE id = (
  SELECT MAX(id) FROM consent_events
  WHERE user_id = e.user_id AND purpose = e.purpose
);

-- Access, correction, erasure, nomination and grievances (Sections 11 to 14).
CREATE TABLE requests (
  id          INTEGER PRIMARY KEY,
  user_id     TEXT NOT NULL,
  kind        TEXT NOT NULL CHECK (kind IN ('access', 'correction', 'erasure', 'nomination', 'grievance')),
  received_at TEXT NOT NULL,
  due_at      TEXT NOT NULL,
  closed_at   TEXT,
  outcome     TEXT,
  -- Rule 14(3): grievances within 90 days. We hold every request to that limit.
  CHECK (julianday(due_at) - julianday(received_at) <= 90)
);

-- An access request has to name everyone the data was shared with (Section 11(1)(b)).
CREATE TABLE vendors (
  id                  INTEGER PRIMARY KEY,
  name                TEXT NOT NULL,
  country             TEXT NOT NULL,
  contract_signed_at  TEXT,
  breach_notice_hours INTEGER
);

CREATE TABLE vendor_data (
  vendor_id INTEGER NOT NULL REFERENCES vendors (id),
  data_item TEXT NOT NULL,
  purpose   TEXT NOT NULL,
  PRIMARY KEY (vendor_id, data_item, purpose)
);
