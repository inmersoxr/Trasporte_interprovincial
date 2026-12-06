ALTER TABLE conecta_bookings ADD COLUMN channel TEXT NOT NULL DEFAULT 'marketplace' CHECK(channel IN ('marketplace','counter'));

ALTER TABLE conecta_bookings ADD COLUMN participants TEXT NOT NULL DEFAULT '[]' CHECK(json_valid(participants) AND json_type(participants)='array');

CREATE TABLE conecta_orders (
 id TEXT PRIMARY KEY,
 booking_id TEXT NOT NULL UNIQUE REFERENCES conecta_bookings(id),
 table_id TEXT NOT NULL REFERENCES conecta_resources(id),
 state TEXT NOT NULL DEFAULT 'kitchen' CHECK(state IN ('kitchen','ready','served','closed')),
 revision INTEGER NOT NULL DEFAULT 1,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX conecta_orders_occupied_table ON conecta_orders(table_id) WHERE state<>'closed';

CREATE TABLE conecta_order_lines (
 order_id TEXT NOT NULL REFERENCES conecta_orders(id),
 item_id TEXT NOT NULL REFERENCES conecta_resources(id),
 label TEXT NOT NULL,
 unit_price_cents INTEGER NOT NULL CHECK(unit_price_cents>=0),
 quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 100),
 PRIMARY KEY(order_id,item_id)
);

CREATE TABLE conecta_tour_guides (
 service_id TEXT NOT NULL,
 starts_at TEXT NOT NULL,
 guide_id TEXT NOT NULL REFERENCES conecta_resources(id),
 assigned_at INTEGER NOT NULL DEFAULT (CAST(unixepoch('subsec')*1000 AS INTEGER)),
 PRIMARY KEY(service_id,starts_at),
 UNIQUE(guide_id,starts_at),
 FOREIGN KEY(service_id,starts_at) REFERENCES conecta_slots(service_id,starts_at)
);

CREATE VIEW conecta_order_context AS
SELECT o.id,json_object('namespace','conecta:order','key',o.id,'type','RestaurantOrder',
 'state',json_object('status',o.state,'revision',o.revision)) entity
FROM conecta_orders o;

CREATE TRIGGER conecta_order_entity AFTER INSERT ON conecta_orders
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_insert((
  SELECT json_group_array(json(record)) FROM entity_operations_entities e
  WHERE (e.namespace='conecta:tourismbooking' AND e.key=NEW.booking_id)
     OR (e.namespace='conecta:resource' AND e.key=NEW.table_id)
 ),'$[#]',json(entity)),'relations',json_array(
  json_object('source',json_object('namespace','conecta:order','key',NEW.id),
   'type','serves_booking','target',json_object('namespace','conecta:tourismbooking','key',NEW.booking_id)),
  json_object('source',json_object('namespace','conecta:order','key',NEW.id),
   'type','serves_table','target',json_object('namespace','conecta:resource','key',NEW.table_id))))
 FROM conecta_order_context WHERE id=NEW.id;
END;

CREATE TRIGGER conecta_order_entity_line AFTER INSERT ON conecta_order_lines
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(json(record)),'relations',json_array(
  json_object('source',json_object('namespace','conecta:order','key',NEW.order_id),
   'type','includes_menu_item','target',json_object('namespace','conecta:resource','key',NEW.item_id),
   'attributes',json_object('quantity',NEW.quantity))))
 FROM entity_operations_entities WHERE namespace='conecta:resource' AND key=NEW.item_id;
END;

CREATE TRIGGER conecta_order_entity_state AFTER UPDATE OF state ON conecta_orders
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(json(entity))) FROM conecta_order_context WHERE id=NEW.id;
END;

CREATE TRIGGER conecta_tour_guide_entity AFTER INSERT ON conecta_tour_guides
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_group_array(json(record)),'relations',json_array(
  json_object('source',json_object('namespace','conecta:slot','key',NEW.service_id||'/'||NEW.starts_at),
   'type','guided_by','target',json_object('namespace','conecta:resource','key',NEW.guide_id),
   'valid_from',strftime('%Y-%m-%dT%H:%M:%fZ',NEW.assigned_at/1000.0,'unixepoch'))))
 FROM entity_operations_entities
 WHERE (namespace='conecta:resource' AND key=NEW.guide_id)
    OR (namespace='conecta:slot' AND key=NEW.service_id||'/'||NEW.starts_at);
END;

CREATE TRIGGER conecta_tour_guide_entity_change AFTER UPDATE OF guide_id ON conecta_tour_guides
WHEN OLD.guide_id<>NEW.guide_id
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_group_array(json(record)),'relations',json_array(
  json_object('source',json_object('namespace','conecta:slot','key',OLD.service_id||'/'||OLD.starts_at),
   'type','guided_by','target',json_object('namespace','conecta:resource','key',OLD.guide_id),
   'valid_from',strftime('%Y-%m-%dT%H:%M:%fZ',OLD.assigned_at/1000.0,'unixepoch'),
   'valid_to',strftime('%Y-%m-%dT%H:%M:%fZ',NEW.assigned_at/1000.0,'unixepoch')),
  json_object('source',json_object('namespace','conecta:slot','key',NEW.service_id||'/'||NEW.starts_at),
   'type','guided_by','target',json_object('namespace','conecta:resource','key',NEW.guide_id),
   'valid_from',strftime('%Y-%m-%dT%H:%M:%fZ',NEW.assigned_at/1000.0,'unixepoch'))))
 FROM entity_operations_entities
 WHERE (namespace='conecta:resource' AND key IN (OLD.guide_id,NEW.guide_id))
    OR (namespace='conecta:slot' AND key=NEW.service_id||'/'||NEW.starts_at);
END;

INSERT INTO schema_migrations(version) VALUES ('0062_conecta_service_operations');
