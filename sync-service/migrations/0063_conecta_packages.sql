CREATE TABLE conecta_packages (
 id TEXT PRIMARY KEY,
 owner_id TEXT NOT NULL REFERENCES users(id),
 agency_id TEXT REFERENCES conecta_entities(id),
 name TEXT NOT NULL,
 revision INTEGER NOT NULL DEFAULT 1,
 state TEXT NOT NULL DEFAULT 'draft' CHECK(state IN ('draft','published')),
 price_cents INTEGER NOT NULL CHECK(price_cents>=0),
 capacity INTEGER NOT NULL CHECK(capacity BETWEEN 1 AND 500),
 reserved INTEGER NOT NULL DEFAULT 0 CHECK(reserved BETWEEN 0 AND capacity),
 components TEXT NOT NULL CHECK(json_valid(components)),
 terms TEXT NOT NULL DEFAULT '[]' CHECK(json_valid(terms))
);
CREATE INDEX conecta_packages_owner ON conecta_packages(owner_id);
CREATE INDEX conecta_packages_agency ON conecta_packages(agency_id,state);

CREATE TABLE conecta_package_sales (
 id TEXT PRIMARY KEY,
 package_id TEXT NOT NULL REFERENCES conecta_packages(id),
 traveler_id TEXT NOT NULL REFERENCES users(id),
 title TEXT NOT NULL,
 price_cents INTEGER NOT NULL,
 quantity INTEGER NOT NULL,
 state TEXT NOT NULL DEFAULT 'confirmed' CHECK(state IN('confirmed','cancelled')),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX conecta_package_sales_traveler ON conecta_package_sales(traveler_id);
CREATE TABLE conecta_package_items (
 sale_id TEXT NOT NULL REFERENCES conecta_package_sales(id),
 booking_id TEXT UNIQUE REFERENCES conecta_bookings(id),
 ticket_id TEXT UNIQUE REFERENCES bookings(id),
 CHECK((booking_id IS NOT NULL)<>(ticket_id IS NOT NULL)),
 UNIQUE(sale_id,booking_id,ticket_id)
);

CREATE TRIGGER conecta_package_entity_sale AFTER INSERT ON conecta_package_sales
WHEN EXISTS(SELECT 1 FROM conecta_packages WHERE id=NEW.package_id AND agency_id IS NOT NULL)
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(
   json_object('namespace','conecta:package','key',p.id,'type','TourPackage',
    'attributes',json_object('agency',p.agency_id),'state',json_object('reserved',p.reserved,'capacity',p.capacity)),
   json_object('namespace','conecta:packagesale','key',NEW.id,'type','TourPackageSale',
    'state',json_object('quantity',NEW.quantity,'status',NEW.state))),
  'relations',json_array(json_object('source',json_object('namespace','conecta:packagesale','key',NEW.id),
    'type','books_package','target',json_object('namespace','conecta:package','key',p.id))))
 FROM conecta_packages p WHERE p.id=NEW.package_id;
END;

CREATE TRIGGER conecta_package_entity_cancellation AFTER UPDATE OF state ON conecta_package_sales
WHEN NEW.state='cancelled' AND OLD.state<>'cancelled'
 AND EXISTS(SELECT 1 FROM conecta_packages WHERE id=NEW.package_id AND agency_id IS NOT NULL)
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(
   json_object('namespace','conecta:package','key',p.id,'type','TourPackage',
    'attributes',json_object('agency',p.agency_id),'state',json_object('reserved',p.reserved,'capacity',p.capacity)),
   json_object('namespace','conecta:packagesale','key',NEW.id,'type','TourPackageSale',
    'state',json_object('quantity',NEW.quantity,'status',NEW.state))))
 FROM conecta_packages p WHERE p.id=NEW.package_id;
END;

CREATE TRIGGER conecta_package_entity_component AFTER INSERT ON conecta_package_items
WHEN EXISTS(SELECT 1 FROM conecta_package_sales s JOIN conecta_packages p ON p.id=s.package_id
  WHERE s.id=NEW.sale_id AND p.agency_id IS NOT NULL)
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_array(json(e.record)),
  'relations',json_array(json_object('source',json_object('namespace','conecta:packagesale','key',NEW.sale_id),
    'type','includes_booking','target',json_object('namespace',e.namespace,'key',e.key))))
 FROM entity_operations_entities e
 WHERE e.namespace=CASE WHEN NEW.ticket_id IS NULL THEN 'conecta:tourismbooking' ELSE 'conecta:transportbooking' END
 AND e.key=coalesce(NEW.ticket_id,NEW.booking_id);
END;

INSERT INTO schema_migrations(version) VALUES ('0063_conecta_packages');
