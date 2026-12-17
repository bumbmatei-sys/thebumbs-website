-- Ministry administration: additive, no public data reads.
CREATE TABLE IF NOT EXISTS ministry_partners (
 id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE, full_name TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','active','paused','inactive','one_time')),
 verified_monthly_cents INTEGER NOT NULL DEFAULT 0 CHECK(verified_monthly_cents BETWEEN 0 AND 10000000),
 notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO ministry_partners(id,email,full_name)
SELECT id,email,full_name FROM partnership_intentions ORDER BY created_at,id;
CREATE TRIGGER IF NOT EXISTS ministry_partner_from_intention AFTER INSERT ON partnership_intentions
BEGIN
 INSERT OR IGNORE INTO ministry_partners(id,email,full_name) VALUES(NEW.id,NEW.email,NEW.full_name);
END;
CREATE TABLE IF NOT EXISTS ministry_contributions (
 id TEXT PRIMARY KEY, partner_id TEXT REFERENCES ministry_partners(id), amount_cents INTEGER NOT NULL CHECK(amount_cents BETWEEN 1 AND 100000000),
 received_on TEXT NOT NULL, method TEXT NOT NULL CHECK(method IN ('paypal','wise','revolut','cashapp','bank','other')),
 original_amount TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT '',
 recorded_by TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 voided_at TEXT, voided_by TEXT
);
CREATE INDEX IF NOT EXISTS ministry_contributions_received ON ministry_contributions(received_on);
CREATE TABLE IF NOT EXISTS ministry_budget (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, planned_cents INTEGER NOT NULL CHECK(planned_cents>=0), sort_order INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO ministry_budget VALUES
('bootcamp','CfaN Bootcamp and Tanzania',1200000,1),('accommodation','Orlando accommodation',400000,2),
('living','Living expenses',400000,3),('transport','Transportation',300000,4),('flights','Flights to Orlando',240000,5),('equipment','Equipment',200000,6);
CREATE TABLE IF NOT EXISTS ministry_expenses (
 id TEXT PRIMARY KEY, budget_id TEXT REFERENCES ministry_budget(id), amount_cents INTEGER NOT NULL CHECK(amount_cents BETWEEN 1 AND 100000000),
 paid_on TEXT NOT NULL, note TEXT NOT NULL DEFAULT '', recorded_by TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 voided_at TEXT, voided_by TEXT
);
CREATE TABLE IF NOT EXISTS ministry_admin_audit(
 id TEXT PRIMARY KEY, actor TEXT NOT NULL, action TEXT NOT NULL, target_id TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
