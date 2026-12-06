CREATE TABLE conecta_home_ads (
 id TEXT PRIMARY KEY,
 title TEXT NOT NULL,
 action_label TEXT NOT NULL,
 image_url TEXT NOT NULL DEFAULT '',
 target_kind TEXT NOT NULL CHECK(target_kind IN('place','package','url')),
 target_value TEXT NOT NULL,
 starts_on TEXT,
 ends_on TEXT,
 priority INTEGER NOT NULL CHECK(priority BETWEEN 0 AND 100),
 state TEXT NOT NULL CHECK(state IN('draft','published','archived')),
 revision INTEGER NOT NULL DEFAULT 1,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 CHECK(starts_on IS NULL OR ends_on IS NULL OR starts_on<=ends_on)
);
CREATE INDEX conecta_home_ads_public ON conecta_home_ads(state,priority DESC,updated_at DESC);
INSERT INTO schema_migrations(version) VALUES ('0066_conecta_promotions');
