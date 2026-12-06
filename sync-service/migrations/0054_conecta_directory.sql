CREATE TABLE conecta_entities (
  id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, kind TEXT NOT NULL
    CHECK(kind IN ('city','hotel','restaurant','carrier','agency','shop','attraction','gad')),
  name TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', source TEXT NOT NULL DEFAULT '',
  attributes TEXT NOT NULL DEFAULT '{}' CHECK(json_valid(attributes)),
  state TEXT NOT NULL DEFAULT 'draft' CHECK(state IN ('draft','published','archived')),
  demo INTEGER NOT NULL DEFAULT 1 CHECK(demo IN (0,1)),
  operator_id TEXT REFERENCES operators(id),
  transport_operator_id TEXT UNIQUE REFERENCES operators(id),
  revision INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX conecta_directory ON conecta_entities(state,kind,slug);
CREATE TABLE conecta_relations (
  source_id TEXT NOT NULL REFERENCES conecta_entities(id),
  target_id TEXT NOT NULL REFERENCES conecta_entities(id),
  kind TEXT NOT NULL CHECK(kind IN ('located_in','promotes','related_to')),
  CHECK(source_id<>target_id),
  PRIMARY KEY(source_id,target_id,kind)
);
CREATE INDEX conecta_relations_target ON conecta_relations(target_id,kind,source_id);
CREATE TABLE conecta_claims (
  id TEXT PRIMARY KEY, entity_id TEXT NOT NULL REFERENCES conecta_entities(id),
  operator_id TEXT NOT NULL REFERENCES operators(id), claimant_id TEXT NOT NULL REFERENCES users(id),
  evidence TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'pending'
    CHECK(state IN ('pending','approved','rejected')),
  reviewer_id TEXT REFERENCES users(id), reviewed_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX conecta_claim_pending ON conecta_claims(entity_id,operator_id) WHERE state='pending';
CREATE TABLE conecta_assertions (id TEXT PRIMARY KEY, ok INTEGER NOT NULL CHECK(ok=1));
CREATE TRIGGER conecta_assertion_cleanup AFTER INSERT ON conecta_assertions
BEGIN DELETE FROM conecta_assertions WHERE id=NEW.id; END;
INSERT INTO schema_migrations(version) VALUES ('0054_conecta_directory');
