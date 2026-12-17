-- Additive migration. Apply to the isolated preview database before testing,
-- and to production only before publishing the reviewed PR.
CREATE TABLE IF NOT EXISTS partnership_intentions (
 id TEXT PRIMARY KEY,
 full_name TEXT NOT NULL,
 email TEXT NOT NULL,
 amount_cents INTEGER NOT NULL CHECK(amount_cents BETWEEN 1 AND 10000000),
 frequency TEXT NOT NULL CHECK(frequency IN ('monthly','once')),
 payment_method TEXT NOT NULL CHECK(payment_method IN ('paypal','wise','revolut','cashapp','bank')),
 locale TEXT NOT NULL CHECK(locale IN ('en','ro')),
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','cancelled')),
 consented_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 newsletter_requested INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 submission_day TEXT NOT NULL,
 UNIQUE(email,amount_cents,frequency,payment_method,submission_day)
);
CREATE INDEX IF NOT EXISTS partnership_intentions_email_created ON partnership_intentions(email,created_at);
