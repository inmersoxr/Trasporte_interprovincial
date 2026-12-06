CREATE TABLE conecta_rooms (
 id TEXT PRIMARY KEY, service_id TEXT NOT NULL REFERENCES conecta_services(id),
 label TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'ready'
 CHECK(state IN ('ready','occupied','cleaning')), UNIQUE(service_id,label)
);
CREATE TABLE conecta_stays (
 booking_id TEXT NOT NULL REFERENCES conecta_bookings(id),
 room_id TEXT NOT NULL REFERENCES conecta_rooms(id), released_at TEXT,
 PRIMARY KEY(booking_id,room_id)
);
CREATE UNIQUE INDEX conecta_active_room ON conecta_stays(room_id) WHERE released_at IS NULL;
INSERT INTO schema_migrations(version) VALUES ('0057_conecta_rooms');
