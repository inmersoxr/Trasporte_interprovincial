-- Two ordinary departures; grouping records only their explicit joint publication.
CREATE TABLE standard_return_pairs(
 id TEXT PRIMARY KEY,operator_id TEXT NOT NULL REFERENCES operators(id),vehicle_id TEXT NOT NULL REFERENCES vehicles(id),
 outbound_id TEXT NOT NULL UNIQUE REFERENCES departures(id),return_id TEXT NOT NULL UNIQUE REFERENCES departures(id),
 created_by TEXT NOT NULL REFERENCES users(id),created_at INTEGER NOT NULL,CHECK(outbound_id<>return_id));
CREATE INDEX return_pairs_operator ON standard_return_pairs(operator_id,created_at);
CREATE TRIGGER return_pair_scope BEFORE INSERT ON standard_return_pairs
WHEN EXISTS(SELECT 1 FROM standard_return_pairs p WHERE p.outbound_id IN(NEW.outbound_id,NEW.return_id) OR p.return_id IN(NEW.outbound_id,NEW.return_id))
 OR NOT EXISTS(SELECT 1 FROM departures a JOIN route_offers ar ON ar.id=a.offer_id JOIN standard_vehicle_slots sa ON sa.departure_id=a.id AND sa.active=1
 JOIN departures b ON b.id=NEW.return_id JOIN route_offers br ON br.id=b.offer_id JOIN standard_vehicle_slots sb ON sb.departure_id=b.id AND sb.active=1
 WHERE a.id=NEW.outbound_id AND a.vehicle_id=NEW.vehicle_id AND b.vehicle_id=NEW.vehicle_id AND ar.operator_id=NEW.operator_id AND br.operator_id=NEW.operator_id
 AND ar.origin=br.destination AND ar.destination=br.origin AND ar.service_type='shared' AND br.service_type='shared' AND a.status='published' AND b.status='published' AND sb.starts_at>=sa.ends_at)
BEGIN SELECT RAISE(ABORT,'return_pair_scope'); END;
CREATE TRIGGER return_pair_immutable BEFORE UPDATE ON standard_return_pairs BEGIN SELECT RAISE(ABORT,'return_pair_immutable'); END;
-- One physical vehicle has only one active real trip, regardless of service kind.
CREATE VIEW standard_tracking_vehicles AS SELECT t.id,t.operator_id,t.mode,t.service_status,COALESCE(d.vehicle_id,b.vehicle_id,c.vehicle_id) AS vehicle_id FROM standard_tracking t LEFT JOIN departures d ON d.id=t.departure_id LEFT JOIN standard_booking_details b ON b.booking_id=t.booking_id LEFT JOIN standard_custom_bookings c ON c.id=t.custom_booking_id;
CREATE INDEX tracking_active_real ON standard_tracking(operator_id) WHERE mode='operations' AND service_status='running';
CREATE TRIGGER tracking_vehicle_insert BEFORE INSERT ON standard_tracking
WHEN NEW.mode='operations' AND NEW.service_status='running' AND EXISTS(SELECT 1 FROM standard_tracking_vehicles t WHERE t.id<>NEW.id AND t.mode='operations' AND t.service_status='running' AND t.vehicle_id=COALESCE((SELECT vehicle_id FROM departures WHERE id=NEW.departure_id),(SELECT vehicle_id FROM standard_booking_details WHERE booking_id=NEW.booking_id),(SELECT vehicle_id FROM standard_custom_bookings WHERE id=NEW.custom_booking_id)))
BEGIN SELECT RAISE(ABORT,'vehicle_already_running'); END;
CREATE TRIGGER tracking_vehicle_update BEFORE UPDATE OF mode,service_status,departure_id,booking_id,custom_booking_id ON standard_tracking
WHEN NEW.mode='operations' AND NEW.service_status='running' AND EXISTS(SELECT 1 FROM standard_tracking_vehicles t WHERE t.id<>NEW.id AND t.mode='operations' AND t.service_status='running' AND t.vehicle_id=COALESCE((SELECT vehicle_id FROM departures WHERE id=NEW.departure_id),(SELECT vehicle_id FROM standard_booking_details WHERE booking_id=NEW.booking_id),(SELECT vehicle_id FROM standard_custom_bookings WHERE id=NEW.custom_booking_id)))
BEGIN SELECT RAISE(ABORT,'vehicle_already_running'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0045_return_pairs');
