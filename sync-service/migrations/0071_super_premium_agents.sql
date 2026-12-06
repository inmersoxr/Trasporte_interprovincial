CREATE TABLE premium_agents (
 id TEXT PRIMARY KEY,
 operator_id TEXT NOT NULL REFERENCES operators(id),
 owner_id TEXT NOT NULL REFERENCES users(id),
 label TEXT NOT NULL,
 secret_hash TEXT NOT NULL UNIQUE,
 finance INTEGER NOT NULL DEFAULT 0 CHECK(finance IN(0,1)),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN(0,1)),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 last_seen_at TEXT,
 revoked_at TEXT
);
CREATE INDEX premium_agents_tenant ON premium_agents(operator_id,created_at,id);

CREATE TABLE premium_agent_proposals (
 id TEXT PRIMARY KEY,
 agent_id TEXT NOT NULL REFERENCES premium_agents(id),
 operator_id TEXT NOT NULL REFERENCES operators(id),
 report_id TEXT NOT NULL REFERENCES premium_intelligence_reports(id),
 request_key TEXT NOT NULL,
 state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN('pending','approved','dismissed')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 decided_by TEXT REFERENCES users(id),
 decided_at TEXT,
 UNIQUE(agent_id,report_id),
 UNIQUE(agent_id,request_key)
);
CREATE INDEX premium_agent_proposal_tenant ON premium_agent_proposals(operator_id,state,created_at);
INSERT INTO schema_migrations(version) VALUES('0071_super_premium_agents');
