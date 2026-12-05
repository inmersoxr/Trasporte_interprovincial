CREATE TABLE conecta_services (
 id TEXT PRIMARY KEY, entity_id TEXT NOT NULL REFERENCES conecta_entities(id),
 name TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('room','table','tour','entry')),
 price_cents INTEGER NOT NULL CHECK(price_cents>=0),
 state TEXT NOT NULL DEFAULT 'active' CHECK(state IN ('active','inactive'))
);
CREATE INDEX conecta_services_entity ON conecta_services(entity_id,state);
CREATE TABLE conecta_slots (
 service_id TEXT NOT NULL REFERENCES conecta_services(id),
 starts_at TEXT NOT NULL, capacity INTEGER NOT NULL CHECK(capacity>0),
 reserved INTEGER NOT NULL DEFAULT 0 CHECK(reserved BETWEEN 0 AND capacity),
 PRIMARY KEY(service_id,starts_at)
);
CREATE TABLE conecta_bookings (
 id TEXT PRIMARY KEY, service_id TEXT NOT NULL REFERENCES conecta_services(id),
 traveler_id TEXT NOT NULL REFERENCES users(id), quantity INTEGER NOT NULL CHECK(quantity>0),
 total_cents INTEGER NOT NULL CHECK(total_cents>=0),
 state TEXT NOT NULL DEFAULT 'confirmed' CHECK(state IN ('confirmed','cancelled','checked_in','completed')),
 payment_mode TEXT NOT NULL DEFAULT 'simulated' CHECK(payment_mode='simulated'),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX conecta_booking_traveler ON conecta_bookings(traveler_id,created_at);
CREATE TABLE conecta_booking_slots (
 booking_id TEXT NOT NULL REFERENCES conecta_bookings(id),
 service_id TEXT NOT NULL, starts_at TEXT NOT NULL,
 PRIMARY KEY(booking_id,starts_at), FOREIGN KEY(service_id,starts_at) REFERENCES conecta_slots(service_id,starts_at)
);
CREATE TRIGGER conecta_slot_allocate BEFORE INSERT ON conecta_booking_slots
BEGIN
 UPDATE conecta_slots SET reserved=reserved+(SELECT quantity FROM conecta_bookings WHERE id=NEW.booking_id)
 WHERE service_id=NEW.service_id AND starts_at=NEW.starts_at;
END;
CREATE TRIGGER conecta_slot_release AFTER UPDATE OF state ON conecta_bookings
WHEN NEW.state='cancelled' AND OLD.state='confirmed'
BEGIN
 UPDATE conecta_slots SET reserved=reserved-NEW.quantity
 WHERE service_id=NEW.service_id AND starts_at IN
 (SELECT starts_at FROM conecta_booking_slots WHERE booking_id=NEW.id);
END;
INSERT INTO schema_migrations(version) VALUES ('0055_conecta_inventory');
