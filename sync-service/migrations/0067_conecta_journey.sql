ALTER TABLE conecta_package_items ADD COLUMN position INTEGER;
UPDATE conecta_package_items AS i SET position=(
 SELECT count(*)-1 FROM conecta_package_items AS previous WHERE previous.sale_id=i.sale_id AND previous.rowid<=i.rowid
);
CREATE UNIQUE INDEX conecta_package_item_position ON conecta_package_items(sale_id,position);
ALTER TABLE conecta_package_sales ADD COLUMN revision INTEGER NOT NULL DEFAULT 1;
CREATE INDEX conecta_itinerary_bookings ON conecta_bookings(traveler_id,channel,created_at,id);
CREATE TABLE conecta_package_changes (
 sale_id TEXT NOT NULL REFERENCES conecta_package_sales(id),
 revision INTEGER NOT NULL,
 from_package TEXT NOT NULL REFERENCES conecta_packages(id),
 to_package TEXT NOT NULL REFERENCES conecta_packages(id),
 old_tickets TEXT NOT NULL CHECK(json_valid(old_tickets)),
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(sale_id,revision)
);
CREATE TRIGGER conecta_package_move_entity AFTER INSERT ON conecta_package_changes
WHEN EXISTS(SELECT 1 FROM conecta_packages WHERE id=NEW.to_package AND agency_id IS NOT NULL)
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(
   json_object('namespace','conecta:package','key',previous.id,'type','TourPackage',
    'attributes',json_object('agency',previous.agency_id),'state',json_object('reserved',previous.reserved,'capacity',previous.capacity)),
   json_object('namespace','conecta:package','key',next.id,'type','TourPackage',
    'attributes',json_object('agency',next.agency_id),'state',json_object('reserved',next.reserved,'capacity',next.capacity)),
   json_object('namespace','conecta:packagesale','key',s.id,'type','TourPackageSale',
    'state',json_object('quantity',s.quantity,'status',s.state,'revision',s.revision))),
   'relations',json_array(
    json_object('source',json_object('namespace','conecta:packagesale','key',s.id),'type','books_package',
     'target',json_object('namespace','conecta:package','key',previous.id),'valid_to',strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    json_object('source',json_object('namespace','conecta:packagesale','key',s.id),'type','books_package',
     'target',json_object('namespace','conecta:package','key',next.id))))
 FROM conecta_package_sales s JOIN conecta_packages previous ON previous.id=NEW.from_package
 JOIN conecta_packages next ON next.id=NEW.to_package WHERE s.id=NEW.sale_id;
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('relations',json_array(json_object('source',json_object('namespace','conecta:packagesale','key',NEW.sale_id),
  'type','includes_booking','target',json_object('namespace','conecta:transportbooking','key',value),
  'valid_to',strftime('%Y-%m-%dT%H:%M:%fZ','now')))) FROM json_each(NEW.old_tickets);
END;

INSERT INTO schema_migrations(version) VALUES ('0067_conecta_journey');
