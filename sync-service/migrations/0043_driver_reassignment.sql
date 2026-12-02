-- Reassignment preserves driver history and validates active driver slots on updates too.
CREATE TABLE standard_departure_driver_history(
 id TEXT PRIMARY KEY,operator_id TEXT NOT NULL REFERENCES operators(id),departure_id TEXT NOT NULL REFERENCES departures(id),
 old_driver_id TEXT REFERENCES standard_drivers(id),old_driver_name TEXT,old_assigned_by TEXT REFERENCES users(id),old_assigned_at TEXT,
 new_driver_id TEXT REFERENCES standard_drivers(id),new_driver_name TEXT,actor_id TEXT NOT NULL REFERENCES users(id),reason TEXT NOT NULL,changed_at INTEGER NOT NULL);
CREATE INDEX departure_driver_history_trip ON standard_departure_driver_history(departure_id,changed_at);
CREATE TRIGGER departure_driver_update_scope BEFORE UPDATE ON standard_departure_drivers
WHEN NEW.departure_id<>OLD.departure_id OR NEW.operator_id<>OLD.operator_id OR NOT EXISTS(
 SELECT 1 FROM departures d JOIN route_offers r ON r.id=d.offer_id JOIN standard_drivers dr ON dr.operator_id=r.operator_id
 WHERE d.id=NEW.departure_id AND r.operator_id=NEW.operator_id AND dr.id=NEW.driver_id AND dr.status='active' AND dr.license_expires_on>=date(d.depart_at,'-5 hours'))
BEGIN SELECT RAISE(ABORT,'driver_scope'); END;
CREATE TRIGGER departure_driver_update_conflict BEFORE UPDATE ON standard_departure_drivers
WHEN EXISTS(SELECT 1 FROM standard_departure_drivers other JOIN standard_vehicle_slots os ON os.departure_id=other.departure_id AND os.active=1 JOIN standard_vehicle_slots ns ON ns.departure_id=NEW.departure_id AND ns.active=1 WHERE other.driver_id=NEW.driver_id AND other.departure_id<>NEW.departure_id AND os.starts_at<ns.ends_at AND os.ends_at>ns.starts_at)
BEGIN SELECT RAISE(ABORT,'trip_driver_conflict'); END;
CREATE TRIGGER departure_driver_slot_update BEFORE UPDATE OF vehicle_id,starts_at,ends_at,active ON standard_vehicle_slots
WHEN NEW.active=1 AND NEW.departure_id IS NOT NULL AND EXISTS(
 SELECT 1 FROM standard_departure_drivers current JOIN standard_departure_drivers other ON other.driver_id=current.driver_id AND other.departure_id<>current.departure_id JOIN standard_vehicle_slots os ON os.departure_id=other.departure_id AND os.active=1
 WHERE current.departure_id=NEW.departure_id AND os.starts_at<NEW.ends_at AND os.ends_at>NEW.starts_at)
BEGIN SELECT RAISE(ABORT,'trip_driver_conflict'); END;
DROP TRIGGER standard_departure_change_guard;
CREATE TRIGGER standard_departure_change_guard BEFORE UPDATE OF vehicle_id,depart_at ON departures
WHEN OLD.status<>'published' OR EXISTS(SELECT 1 FROM standard_passengers p JOIN bookings b ON b.id=p.booking_id WHERE b.departure_id=OLD.id AND p.boarded_at IS NOT NULL)
 OR EXISTS(SELECT 1 FROM seat_claims sc JOIN vehicles v ON v.id=NEW.vehicle_id WHERE sc.departure_id=OLD.id AND sc.status IN('held','confirmed') AND sc.seat_number>v.capacity)
 OR NOT EXISTS(SELECT 1 FROM vehicles v JOIN operators o ON o.id=v.operator_id JOIN route_offers r ON r.id=OLD.offer_id WHERE v.id=NEW.vehicle_id AND v.status='active' AND o.id=r.operator_id AND o.status='approved' AND (o.data_scope='qa' OR EXISTS(SELECT 1 FROM pilot_operators po JOIN pilot_vehicles pv ON pv.operator_id=po.operator_id WHERE po.operator_id=o.id AND po.enabled=1 AND pv.vehicle_id=v.id) OR EXISTS(SELECT 1 FROM standard_documented_vehicles WHERE id=v.id)))
BEGIN SELECT RAISE(ABORT,'service_change_not_allowed'); END;
-- A legacy vehicle account must not inherit a trip explicitly driven by another profile.
DROP VIEW organization_departure_operation;
DROP VIEW organization_departure_access;
CREATE VIEW organization_departure_access AS SELECT DISTINCT m.user_id,v.operator_id,d.id AS departure_id FROM memberships m JOIN users u ON u.id=m.user_id AND u.status='active' JOIN vehicles v ON v.operator_id=m.operator_id JOIN departures d ON d.vehicle_id=v.id WHERE EXISTS(SELECT 1 FROM organization_capabilities c WHERE c.user_id=m.user_id AND c.operator_id=m.operator_id AND c.capability IN('*','trips.read')) AND (EXISTS(SELECT 1 FROM organization_capabilities c WHERE c.user_id=m.user_id AND c.operator_id=m.operator_id AND c.capability IN('*','trips.all')) OR EXISTS(SELECT 1 FROM organization_effective_roles e WHERE e.user_id=m.user_id AND e.operator_id=m.operator_id AND e.role='driver') AND (EXISTS(SELECT 1 FROM standard_departure_drivers td JOIN standard_drivers dr ON dr.id=td.driver_id WHERE td.departure_id=d.id AND dr.user_id=m.user_id) OR NOT EXISTS(SELECT 1 FROM standard_departure_drivers td JOIN standard_drivers dr ON dr.id=td.driver_id WHERE td.departure_id=d.id AND (dr.user_id IS NOT NULL OR td.driver_id IS NOT (SELECT default_driver_id FROM vehicles WHERE id=d.vehicle_id))) AND d.suppress_default_driver=0 AND EXISTS(SELECT 1 FROM premium_assignments a WHERE a.vehicle_id=v.id AND a.driver_user_id=m.user_id)) OR EXISTS(SELECT 1 FROM organization_effective_roles e JOIN organization_vehicle_access_grants g ON g.user_id=e.user_id AND g.operator_id=e.operator_id WHERE e.user_id=m.user_id AND e.operator_id=m.operator_id AND e.role='vehicle_owner' AND g.vehicle_id=v.id));
CREATE VIEW organization_departure_operation AS SELECT a.* FROM organization_departure_access a JOIN departures d ON d.id=a.departure_id WHERE EXISTS(SELECT 1 FROM organization_capabilities c WHERE c.user_id=a.user_id AND c.operator_id=a.operator_id AND c.capability IN('*','trips.operate')) AND (EXISTS(SELECT 1 FROM organization_capabilities c WHERE c.user_id=a.user_id AND c.operator_id=a.operator_id AND c.capability IN('*','trips.operate_all')) OR EXISTS(SELECT 1 FROM organization_effective_roles e WHERE e.user_id=a.user_id AND e.operator_id=a.operator_id AND e.role='driver') AND (EXISTS(SELECT 1 FROM standard_departure_drivers td JOIN standard_drivers dr ON dr.id=td.driver_id WHERE td.departure_id=d.id AND dr.user_id=a.user_id) OR NOT EXISTS(SELECT 1 FROM standard_departure_drivers td JOIN standard_drivers dr ON dr.id=td.driver_id WHERE td.departure_id=d.id AND (dr.user_id IS NOT NULL OR td.driver_id IS NOT (SELECT default_driver_id FROM vehicles WHERE id=d.vehicle_id))) AND d.suppress_default_driver=0 AND EXISTS(SELECT 1 FROM premium_assignments p WHERE p.vehicle_id=d.vehicle_id AND p.driver_user_id=a.user_id)));
ALTER TABLE standard_service_changes ADD COLUMN details_json TEXT CHECK(details_json IS NULL OR json_valid(details_json));
CREATE TRIGGER departure_layout_preserves_claims BEFORE UPDATE ON standard_departure_layouts
WHEN EXISTS(SELECT 1 FROM seat_claims sc WHERE sc.departure_id=NEW.departure_id AND sc.status IN('held','confirmed') AND (sc.seat_number>NEW.capacity OR EXISTS(SELECT 1 FROM json_each(NEW.layout_json,'$.seats') s WHERE json_extract(s.value,'$.number')=sc.seat_number AND json_extract(s.value,'$.blocked')=1)))
BEGIN SELECT RAISE(ABORT,'seat_unavailable'); END;
CREATE TRIGGER vehicle_capacity_preserves_active_departures BEFORE UPDATE OF capacity ON vehicles
WHEN NEW.capacity<OLD.capacity AND EXISTS(SELECT 1 FROM departures d LEFT JOIN standard_departure_layouts l ON l.departure_id=d.id WHERE d.vehicle_id=OLD.id AND COALESCE(l.capacity,OLD.capacity)>NEW.capacity AND d.status IN('published','boarding','running') AND (unixepoch(d.depart_at)>unixepoch('now') OR d.status IN('boarding','running')))
BEGIN SELECT RAISE(ABORT,'active_departure_capacity'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0043_driver_reassignment');
