-- Temporary driver windows share the existing driver, vehicle and trip identities.
CREATE TABLE standard_driver_periods(
 id TEXT PRIMARY KEY,operator_id TEXT NOT NULL REFERENCES operators(id),vehicle_id TEXT NOT NULL REFERENCES vehicles(id),driver_id TEXT NOT NULL REFERENCES standard_drivers(id),
 starts_at INTEGER NOT NULL,ends_at INTEGER NOT NULL,
 status TEXT NOT NULL DEFAULT 'active' CHECK(status IN('active','cancelled')),reason TEXT NOT NULL,
 revision INTEGER NOT NULL DEFAULT 1,created_by TEXT NOT NULL REFERENCES users(id),created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,CHECK(starts_at<ends_at));
CREATE INDEX driver_period_vehicle_time ON standard_driver_periods(vehicle_id,status,starts_at,ends_at);
CREATE TRIGGER driver_period_insert_scope BEFORE INSERT ON standard_driver_periods
WHEN NOT EXISTS(SELECT 1 FROM vehicles v JOIN standard_drivers dr ON dr.operator_id=v.operator_id WHERE v.id=NEW.vehicle_id AND v.operator_id=NEW.operator_id AND dr.id=NEW.driver_id AND dr.status='active' AND dr.license_expires_on>=date((NEW.ends_at-1)/1000,'unixepoch','-5 hours'))
BEGIN SELECT RAISE(ABORT,'driver_scope'); END;
CREATE TRIGGER driver_period_update_scope BEFORE UPDATE ON standard_driver_periods
WHEN NEW.id<>OLD.id OR NEW.operator_id<>OLD.operator_id OR NEW.vehicle_id<>OLD.vehicle_id OR NEW.status='active' AND NOT EXISTS(SELECT 1 FROM standard_drivers dr WHERE dr.id=NEW.driver_id AND dr.operator_id=NEW.operator_id AND dr.status='active' AND dr.license_expires_on>=date((NEW.ends_at-1)/1000,'unixepoch','-5 hours'))
BEGIN SELECT RAISE(ABORT,'driver_scope'); END;
CREATE TRIGGER driver_period_insert_overlap BEFORE INSERT ON standard_driver_periods
WHEN NEW.status='active' AND EXISTS(SELECT 1 FROM standard_driver_periods p WHERE p.vehicle_id=NEW.vehicle_id AND p.status='active' AND p.starts_at<NEW.ends_at AND p.ends_at>NEW.starts_at)
BEGIN SELECT RAISE(ABORT,'driver_period_overlap'); END;
CREATE TRIGGER driver_period_update_overlap BEFORE UPDATE ON standard_driver_periods
WHEN NEW.status='active' AND EXISTS(SELECT 1 FROM standard_driver_periods p WHERE p.vehicle_id=NEW.vehicle_id AND p.id<>NEW.id AND p.status='active' AND p.starts_at<NEW.ends_at AND p.ends_at>NEW.starts_at)
BEGIN SELECT RAISE(ABORT,'driver_period_overlap'); END;
CREATE VIEW standard_vehicle_driver_windows AS
 SELECT id AS vehicle_id,operator_id,default_driver_id AS driver_id,0 AS priority,0 AS starts_at,253402300799999 AS ends_at,NULL AS period_id FROM vehicles
 UNION ALL SELECT vehicle_id,operator_id,driver_id,1 AS priority,starts_at,ends_at,id AS period_id FROM standard_driver_periods WHERE status='active';
DROP TRIGGER ground_departure_driver;
CREATE TRIGGER ground_departure_driver AFTER INSERT ON departures WHEN NEW.suppress_default_driver=0 BEGIN
 INSERT INTO standard_departure_drivers(departure_id,operator_id,driver_id,driver_name,assigned_by)
 SELECT NEW.id,v.operator_id,dr.id,dr.full_name,(SELECT user_id FROM memberships WHERE operator_id=v.operator_id AND role='owner' LIMIT 1)
 FROM vehicles v JOIN standard_drivers dr ON dr.id=COALESCE(NEW.driver_override_id,(SELECT w.driver_id FROM standard_vehicle_driver_windows w WHERE w.vehicle_id=v.id AND w.starts_at<=unixepoch(NEW.depart_at)*1000 AND w.ends_at>unixepoch(NEW.depart_at)*1000 ORDER BY w.priority DESC LIMIT 1))
 AND dr.operator_id=v.operator_id AND dr.status='active' AND dr.license_expires_on>=date(NEW.depart_at,'-5 hours') WHERE v.id=NEW.vehicle_id;
END;
CREATE TRIGGER automatic_departure_driver_valid BEFORE INSERT ON departures
WHEN NEW.suppress_default_driver=0 AND NEW.driver_override_id IS NULL AND EXISTS(
 SELECT 1 FROM standard_vehicle_driver_windows w LEFT JOIN standard_drivers dr ON dr.id=w.driver_id AND dr.operator_id=w.operator_id AND dr.status='active' AND dr.license_expires_on>=date(NEW.depart_at,'-5 hours')
 WHERE w.vehicle_id=NEW.vehicle_id AND w.driver_id IS NOT NULL AND w.starts_at<=unixepoch(NEW.depart_at)*1000 AND w.ends_at>unixepoch(NEW.depart_at)*1000
 AND w.priority=(SELECT MAX(x.priority) FROM standard_vehicle_driver_windows x WHERE x.vehicle_id=w.vehicle_id AND x.starts_at<=unixepoch(NEW.depart_at)*1000 AND x.ends_at>unixepoch(NEW.depart_at)*1000) AND dr.id IS NULL)
BEGIN SELECT RAISE(ABORT,'driver_scope'); END;
CREATE TABLE standard_driver_period_events(
 id TEXT PRIMARY KEY,period_id TEXT NOT NULL REFERENCES standard_driver_periods(id) DEFERRABLE INITIALLY DEFERRED,operator_id TEXT NOT NULL REFERENCES operators(id),vehicle_id TEXT NOT NULL REFERENCES vehicles(id),actor_id TEXT NOT NULL REFERENCES users(id),
 action TEXT NOT NULL,reason TEXT NOT NULL,vehicle_revision INTEGER NOT NULL,periods_json TEXT NOT NULL CHECK(json_valid(periods_json)),targets_json TEXT NOT NULL CHECK(json_valid(targets_json)),from_at INTEGER NOT NULL,to_at INTEGER NOT NULL,created_at INTEGER NOT NULL,before_json TEXT CHECK(before_json IS NULL OR json_valid(before_json)),after_json TEXT NOT NULL CHECK(json_valid(after_json)));
CREATE TRIGGER driver_period_plan_current BEFORE INSERT ON standard_driver_period_events
WHEN NEW.vehicle_revision IS NOT (SELECT revision FROM vehicles WHERE id=NEW.vehicle_id AND operator_id=NEW.operator_id)
 OR (SELECT COUNT(*) FROM standard_driver_periods WHERE vehicle_id=NEW.vehicle_id)<>json_array_length(NEW.periods_json)
 OR EXISTS(SELECT 1 FROM json_each(NEW.periods_json) j LEFT JOIN standard_driver_periods p ON p.id=json_extract(j.value,'$.id') AND p.vehicle_id=NEW.vehicle_id WHERE p.revision IS NOT json_extract(j.value,'$.revision'))
 OR (SELECT COUNT(*) FROM departures d WHERE d.vehicle_id=NEW.vehicle_id AND d.driver_override_id IS NULL AND d.suppress_default_driver=0 AND d.status='published' AND unixepoch(d.depart_at)*1000>NEW.created_at AND unixepoch(d.depart_at)*1000>=NEW.from_at AND unixepoch(d.depart_at)*1000<NEW.to_at)<>json_array_length(NEW.targets_json)
 OR EXISTS(SELECT 1 FROM json_each(NEW.targets_json) j LEFT JOIN departures d ON d.id=json_extract(j.value,'$.id') AND d.vehicle_id=NEW.vehicle_id WHERE d.revision IS NOT json_extract(j.value,'$.revision') OR d.status<>'published' OR unixepoch(d.depart_at)*1000<=unixepoch('now')*1000)
OR EXISTS(SELECT 1 FROM json_each(NEW.targets_json) j JOIN bookings b ON b.departure_id=json_extract(j.value,'$.id') JOIN standard_passengers p ON p.booking_id=b.id WHERE json_extract(j.value,'$.changed')=1 AND p.boarded_at IS NOT NULL)
BEGIN SELECT RAISE(ABORT,'driver_period_changed'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0044_driver_periods');
