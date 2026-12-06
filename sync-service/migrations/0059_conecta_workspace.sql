CREATE TABLE conecta_resources (
 id TEXT PRIMARY KEY,
 entity_id TEXT NOT NULL REFERENCES conecta_entities(id),
 kind TEXT NOT NULL CHECK(kind IN ('table','menu_item','guide')),
 label TEXT NOT NULL,
 price_cents INTEGER CHECK(price_cents>=0),
 UNIQUE(entity_id,kind,label)
);
INSERT INTO schema_migrations(version) VALUES ('0059_conecta_workspace');
