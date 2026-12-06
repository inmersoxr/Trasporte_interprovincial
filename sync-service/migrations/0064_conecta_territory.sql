ALTER TABLE conecta_entities ADD COLUMN operated_by_conecta INTEGER NOT NULL DEFAULT 0 CHECK(operated_by_conecta IN(0,1));

CREATE TABLE conecta_campaigns (
 id TEXT PRIMARY KEY,
 gad_id TEXT NOT NULL REFERENCES conecta_entities(id),
 target_id TEXT NOT NULL REFERENCES conecta_entities(id),
 title TEXT NOT NULL,
 description TEXT NOT NULL,
 starts_on TEXT NOT NULL,
 ends_on TEXT NOT NULL CHECK(ends_on>=starts_on),
 state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','published','rejected','withdrawn')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(gad_id,target_id,title,starts_on)
);
CREATE INDEX conecta_campaign_target ON conecta_campaigns(target_id,state,starts_on,ends_on);

CREATE VIEW conecta_gad_targets AS
SELECT g.id AS gad_id,city.id AS city_id,city.id AS target_id
FROM conecta_entities g
JOIN conecta_relations d ON d.source_id=g.id AND d.kind='located_in'
JOIN conecta_entities city ON city.id=d.target_id
WHERE g.kind='gad' AND g.state='published' AND city.state='published'
UNION
SELECT g.id,city.id,t.id
FROM conecta_entities g
JOIN conecta_relations d ON d.source_id=g.id AND d.kind='located_in'
JOIN conecta_entities city ON city.id=d.target_id
JOIN conecta_relations l ON l.target_id=city.id AND l.kind='located_in'
JOIN conecta_entities t ON t.id=l.source_id
WHERE g.kind='gad' AND g.state='published' AND city.state='published' AND t.state='published' AND t.kind!='gad';

CREATE TABLE conecta_reviews (
 id TEXT PRIMARY KEY,
 booking_id TEXT NOT NULL UNIQUE REFERENCES conecta_bookings(id),
 entity_id TEXT NOT NULL REFERENCES conecta_entities(id),
 score INTEGER NOT NULL CHECK(score BETWEEN 1 AND 5),
 comment TEXT NOT NULL,
 state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','published','rejected','withdrawn')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX conecta_reviews_entity ON conecta_reviews(entity_id,state,created_at);

CREATE TRIGGER conecta_campaign_context AFTER UPDATE OF state ON conecta_campaigns
WHEN NEW.state='published' OR OLD.state='published'
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 VALUES(json_object('entities',json_array(json_object('namespace','conecta:campaign','key',NEW.id,'type','TerritorialCampaign',
  'state',json_object('publication',NEW.state,'startsOn',NEW.starts_on,'endsOn',NEW.ends_on),
  'attributes',json_object('territorialAuthority',NEW.gad_id,'targetPlace',NEW.target_id)))));
END;

CREATE TABLE conecta_coupons (
 id TEXT PRIMARY KEY,
 entity_id TEXT NOT NULL REFERENCES conecta_entities(id),
 code TEXT NOT NULL,
 percent INTEGER NOT NULL CHECK(percent BETWEEN 1 AND 90),
 ends_on TEXT NOT NULL,
 use_limit INTEGER NOT NULL CHECK(use_limit BETWEEN 1 AND 10000),
 uses INTEGER NOT NULL DEFAULT 0 CHECK(uses BETWEEN 0 AND use_limit),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN(0,1)),
 UNIQUE(entity_id,code)
);
CREATE TABLE conecta_coupon_redemptions (
 booking_id TEXT PRIMARY KEY REFERENCES conecta_bookings(id),
 coupon_id TEXT NOT NULL REFERENCES conecta_coupons(id),
 traveler_id TEXT NOT NULL REFERENCES users(id),
 discount_cents INTEGER NOT NULL CHECK(discount_cents>=0),
 UNIQUE(coupon_id,traveler_id)
);

INSERT INTO schema_migrations(version) VALUES ('0064_conecta_territory');
