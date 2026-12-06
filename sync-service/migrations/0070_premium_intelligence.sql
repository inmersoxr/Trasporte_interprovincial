-- Development entitlement separate from the existing commercial plans.
CREATE TABLE premium_intelligence_entitlements (
 operator_id TEXT PRIMARY KEY REFERENCES operators(id),
 active INTEGER NOT NULL CHECK(active IN(0,1)),
 granted_by TEXT NOT NULL REFERENCES users(id),
 changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE premium_intelligence_preferences (
 operator_id TEXT PRIMARY KEY REFERENCES operators(id),
 enabled INTEGER NOT NULL CHECK(enabled IN(0,1)),
 morning INTEGER NOT NULL CHECK(morning BETWEEN 0 AND 1439),
 evening INTEGER NOT NULL CHECK(evening BETWEEN 0 AND 1439),
 alerts INTEGER NOT NULL CHECK(alerts IN(0,1)),
 revision INTEGER NOT NULL,
 next_at INTEGER NOT NULL,
 next_alert_at INTEGER NOT NULL,
 retry_at INTEGER NOT NULL DEFAULT 0,
 failures INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX premium_intelligence_daily_due ON premium_intelligence_preferences(enabled,next_at);
CREATE INDEX premium_intelligence_alert_due ON premium_intelligence_preferences(enabled,alerts,next_alert_at);
CREATE TABLE premium_intelligence_reports (
 id TEXT PRIMARY KEY,
 operator_id TEXT NOT NULL REFERENCES operators(id),
 day TEXT NOT NULL,
 kind TEXT NOT NULL,
 snapshot TEXT NOT NULL CHECK(json_valid(snapshot)),
 created_at INTEGER NOT NULL,
 acknowledged_at INTEGER,
 acknowledged_by TEXT REFERENCES users(id)
);
CREATE INDEX premium_intelligence_report_tenant ON premium_intelligence_reports(operator_id,created_at DESC,id DESC);

CREATE TABLE entity_operations_organization_ids (
 operator_id TEXT PRIMARY KEY REFERENCES operators(id),
 entity_id TEXT NOT NULL UNIQUE
);
CREATE TABLE premium_intelligence_delegations (
 id TEXT PRIMARY KEY,
 operator_id TEXT NOT NULL REFERENCES operators(id),
 actor_id TEXT NOT NULL REFERENCES users(id),
 scope TEXT NOT NULL CHECK(scope IN('operations','finance','review')),
 expires_at INTEGER NOT NULL,
 revoked_at INTEGER
);
CREATE INDEX premium_intelligence_delegation_tenant ON premium_intelligence_delegations(operator_id,actor_id,expires_at);
INSERT INTO schema_migrations(version) VALUES('0070_premium_intelligence');

CREATE TABLE premium_intelligence_assertions (
 id TEXT PRIMARY KEY,
 valid INTEGER NOT NULL CHECK(valid=1)
);
-- Populate only the acknowledgment mapping for organizations already sent to Core.
INSERT INTO entity_operations_outbox(payload)
SELECT json_object('entities',json_array(json(record)))
FROM entity_operations_entities WHERE namespace='conecta:organization';
