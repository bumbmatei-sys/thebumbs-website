CREATE TABLE IF NOT EXISTS ministry_admin_users (
 username TEXT PRIMARY KEY COLLATE NOCASE,
 display_name TEXT NOT NULL,
 password_salt TEXT NOT NULL CHECK(length(password_salt)=64),
 password_hash TEXT NOT NULL CHECK(length(password_hash)=64),
 iterations INTEGER NOT NULL DEFAULT 100000,
 enabled INTEGER NOT NULL DEFAULT 1 CHECK(enabled IN (0,1))
);
CREATE TABLE IF NOT EXISTS ministry_admin_sessions (
 token_hash TEXT PRIMARY KEY,
 username TEXT NOT NULL REFERENCES ministry_admin_users(username) ON DELETE CASCADE,
 expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS ministry_admin_sessions_expiry ON ministry_admin_sessions(expires_at);
CREATE TABLE IF NOT EXISTS ministry_admin_login_limits (
 bucket TEXT PRIMARY KEY,
 attempts INTEGER NOT NULL,
 expires_at INTEGER NOT NULL
);
