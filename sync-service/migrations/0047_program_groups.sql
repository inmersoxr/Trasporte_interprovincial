-- Additive relationship; ordinary schedules, departures, bookings and renewal stay intact.
CREATE TABLE standard_program_groups(
 id TEXT PRIMARY KEY,
 operator_id TEXT NOT NULL REFERENCES operators(id),
 created_by TEXT NOT NULL REFERENCES users(id),
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE standard_program_members(
 group_id TEXT NOT NULL REFERENCES standard_program_groups(id),
 schedule_id TEXT NOT NULL UNIQUE REFERENCES standard_recurring_schedules(id),
 position INTEGER NOT NULL CHECK(position BETWEEN 0 AND 99),
 leg TEXT NOT NULL CHECK(leg IN('outbound','return')),
 PRIMARY KEY(group_id,position,leg)
);
CREATE INDEX standard_program_groups_operator ON standard_program_groups(operator_id,created_at,id);
CREATE TRIGGER standard_program_member_scope BEFORE INSERT ON standard_program_members
WHEN NOT EXISTS(SELECT 1 FROM standard_program_groups g JOIN standard_recurring_schedules s ON s.operator_id=g.operator_id WHERE g.id=NEW.group_id AND s.id=NEW.schedule_id)
BEGIN SELECT RAISE(ABORT,'program_group_scope'); END;
CREATE TRIGGER standard_program_member_scope_update BEFORE UPDATE ON standard_program_members
WHEN NOT EXISTS(SELECT 1 FROM standard_program_groups g JOIN standard_recurring_schedules s ON s.operator_id=g.operator_id WHERE g.id=NEW.group_id AND s.id=NEW.schedule_id)
BEGIN SELECT RAISE(ABORT,'program_group_scope'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0047_program_groups');
