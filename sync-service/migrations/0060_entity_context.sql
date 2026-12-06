CREATE TABLE entity_outbox (
 seq INTEGER PRIMARY KEY AUTOINCREMENT,
 payload TEXT NOT NULL CHECK(json_valid(payload)),
 request_id TEXT UNIQUE
);

CREATE TABLE entity_directory_ids (
 place_id TEXT PRIMARY KEY REFERENCES conecta_entities(id),
 entity_id TEXT NOT NULL UNIQUE
);

CREATE VIEW entity_public_fiches AS
SELECT id, json_object(
 'namespace','conecta:place','key',id,'type','Place',
 'attributes',json_object('slug',CASE WHEN state='published' THEN slug END,
  'name',CASE WHEN state='published' THEN name END,'kind',kind,'demo',demo),
 'state',json_object('publication',CASE WHEN state='published' THEN 'published' ELSE 'withdrawn' END,
  'revision',revision)) AS entity
FROM conecta_entities;

CREATE TABLE entity_public_links (
 source_id TEXT NOT NULL,
 target_id TEXT NOT NULL,
 kind TEXT NOT NULL,
 starts INTEGER NOT NULL,
 ends INTEGER,
 PRIMARY KEY(source_id,target_id,kind)
);

CREATE VIEW entity_eligible_links AS
SELECT r.source_id,r.target_id,r.kind
FROM conecta_relations r JOIN conecta_entities s ON s.id=r.source_id
 JOIN conecta_entities t ON t.id=r.target_id
WHERE s.state='published' AND t.state='published';

CREATE VIEW entity_link_records AS
SELECT source_id,target_id,kind,json_object(
 'source',json_object('namespace','conecta:place','key',source_id),
 'target',json_object('namespace','conecta:place','key',target_id),
 'type',kind,'valid_from',strftime('%Y-%m-%dT%H:%M:%fZ',starts/1000.0,'unixepoch'),
 'valid_to',strftime('%Y-%m-%dT%H:%M:%fZ',ends/1000.0,'unixepoch')) AS relation
FROM entity_public_links;

CREATE TRIGGER entity_link_start AFTER INSERT ON entity_public_links
BEGIN
 INSERT INTO entity_outbox(payload)
 SELECT json_object('relations',json_array(json(relation))) FROM entity_link_records
 WHERE source_id=NEW.source_id AND target_id=NEW.target_id AND kind=NEW.kind;
END;

CREATE TRIGGER entity_link_change AFTER UPDATE ON entity_public_links
BEGIN
 INSERT INTO entity_outbox(payload)
 SELECT json_object('relations',json_array(json(relation))) FROM entity_link_records
 WHERE source_id=NEW.source_id AND target_id=NEW.target_id AND kind=NEW.kind;
END;

-- Populate the directory before publishing edges, so both endpoints resolve.
INSERT INTO entity_outbox(payload)
SELECT json_object('entities',json_array(json(p.entity))) FROM entity_public_fiches p
 JOIN conecta_entities e ON e.id=p.id WHERE e.state='published' ORDER BY p.id;

INSERT INTO entity_public_links(source_id,target_id,kind,starts)
SELECT source_id,target_id,kind,CAST(unixepoch('subsec')*1000 AS INTEGER) FROM entity_eligible_links;

CREATE TRIGGER entity_fiche_create AFTER INSERT ON conecta_entities WHEN NEW.state='published'
BEGIN
 INSERT INTO entity_outbox(payload)
 SELECT json_object('entities',json_array(json(entity))) FROM entity_public_fiches WHERE id=NEW.id;
END;

CREATE TRIGGER entity_fiche_update AFTER UPDATE ON conecta_entities
WHEN OLD.state='published' OR NEW.state='published'
BEGIN
 INSERT INTO entity_outbox(payload)
 SELECT json_object('entities',json_array(json(entity))) FROM entity_public_fiches WHERE id=NEW.id;
 UPDATE entity_public_links SET ends=max(starts+1,CAST(unixepoch('subsec')*1000 AS INTEGER))
 WHERE ends IS NULL AND NEW.state<>'published' AND (source_id=NEW.id OR target_id=NEW.id);
 INSERT INTO entity_public_links(source_id,target_id,kind,starts)
 SELECT source_id,target_id,kind,CAST(unixepoch('subsec')*1000 AS INTEGER) FROM entity_eligible_links
 WHERE OLD.state<>'published' AND (source_id=NEW.id OR target_id=NEW.id)
 ON CONFLICT(source_id,target_id,kind) DO UPDATE SET starts=max(excluded.starts,entity_public_links.ends+1),ends=NULL
 WHERE entity_public_links.ends IS NOT NULL;
END;

CREATE TRIGGER entity_relation_create AFTER INSERT ON conecta_relations
BEGIN
 INSERT INTO entity_public_links(source_id,target_id,kind,starts)
 SELECT source_id,target_id,kind,CAST(unixepoch('subsec')*1000 AS INTEGER) FROM entity_eligible_links
 WHERE source_id=NEW.source_id AND target_id=NEW.target_id AND kind=NEW.kind
 ON CONFLICT(source_id,target_id,kind) DO UPDATE SET starts=max(excluded.starts,entity_public_links.ends+1),ends=NULL
 WHERE entity_public_links.ends IS NOT NULL;
END;

CREATE TRIGGER entity_relation_remove AFTER DELETE ON conecta_relations
BEGIN
 UPDATE entity_public_links SET ends=max(starts+1,CAST(unixepoch('subsec')*1000 AS INTEGER))
 WHERE ends IS NULL AND source_id=OLD.source_id AND target_id=OLD.target_id AND kind=OLD.kind;
END;

INSERT INTO schema_migrations(version) VALUES ('0060_entity_context');
