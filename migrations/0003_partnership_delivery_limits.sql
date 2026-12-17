CREATE INDEX IF NOT EXISTS partnership_intentions_created ON partnership_intentions(created_at);
CREATE TABLE IF NOT EXISTS partnership_welcome_reservations (
  intention_id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS partnership_welcome_created ON partnership_welcome_reservations(created_at);
