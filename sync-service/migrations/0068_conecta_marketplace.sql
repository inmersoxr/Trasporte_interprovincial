CREATE TABLE conecta_products (
 id TEXT PRIMARY KEY,
 entity_id TEXT NOT NULL REFERENCES conecta_entities(id),
 name TEXT NOT NULL,
 price_cents INTEGER NOT NULL CHECK(price_cents>=0),
 available INTEGER NOT NULL CHECK(available>=0),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN(0,1)),
 revision INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX conecta_products_place ON conecta_products(entity_id,active,id);
CREATE TABLE conecta_product_sales (
 id TEXT PRIMARY KEY,
 product_id TEXT NOT NULL REFERENCES conecta_products(id),
 actor_id TEXT NOT NULL REFERENCES users(id),
 label TEXT NOT NULL,
 quantity INTEGER NOT NULL CHECK(quantity>0),
 unit_cents INTEGER NOT NULL CHECK(unit_cents>=0),
 channel TEXT NOT NULL CHECK(channel IN('marketplace','counter')),
 state TEXT NOT NULL DEFAULT 'confirmed' CHECK(state IN('confirmed','cancelled','completed')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX conecta_product_sales_actor ON conecta_product_sales(actor_id,created_at);

CREATE TABLE conecta_ad_touches (
 id TEXT PRIMARY KEY,
 ad_id TEXT NOT NULL REFERENCES conecta_home_ads(id),
 shown_at TEXT,
 clicked_at TEXT
);
CREATE INDEX conecta_ad_touch_campaign ON conecta_ad_touches(ad_id,clicked_at);
CREATE TABLE conecta_ad_conversions (
 touch_id TEXT PRIMARY KEY REFERENCES conecta_ad_touches(id),
 kind TEXT NOT NULL CHECK(kind IN('service','package','shop')),
 reference_id TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(kind,reference_id)
);

CREATE TRIGGER conecta_product_entity_sale AFTER INSERT ON conecta_product_sales
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(
   json_object('namespace','conecta:product','key',p.id,'type','ShopProduct','attributes',json_object('place',p.entity_id),'state',json_object('available',p.available)),
   json_object('namespace','conecta:productsale','key',NEW.id,'type','ShopSale','state',json_object('status',NEW.state,'quantity',NEW.quantity))),
   'relations',json_array(json_object('source',json_object('namespace','conecta:productsale','key',NEW.id),
     'type','books_product','target',json_object('namespace','conecta:product','key',p.id))))
 FROM conecta_products p WHERE p.id=NEW.product_id;
END;
CREATE TRIGGER conecta_product_entity_cancel AFTER UPDATE OF state ON conecta_product_sales WHEN OLD.state<>NEW.state
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(
   json_object('namespace','conecta:product','key',p.id,'type','ShopProduct','attributes',json_object('place',p.entity_id),'state',json_object('available',p.available)),
   json_object('namespace','conecta:productsale','key',NEW.id,'type','ShopSale','state',json_object('status',NEW.state,'quantity',NEW.quantity))))
 FROM conecta_products p WHERE p.id=NEW.product_id;
END;

INSERT INTO schema_migrations(version) VALUES ('0068_conecta_marketplace');

INSERT OR IGNORE INTO organization_role_definitions(role,label,capabilities_json,assignable)
VALUES ('shop_cashier','Mostrador de comercio','["conecta.shop.operate"]',1);
