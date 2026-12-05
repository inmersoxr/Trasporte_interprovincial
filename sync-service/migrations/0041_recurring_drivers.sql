-- Preserve the selected driver on recurring templates and generated departures.
ALTER TABLE standard_recurring_schedules ADD COLUMN driver_override_id TEXT REFERENCES standard_drivers(id);
ALTER TABLE standard_recurring_schedules ADD COLUMN suppress_default_driver INTEGER NOT NULL DEFAULT 0 CHECK(suppress_default_driver IN(0,1));
CREATE TRIGGER recurring_driver_company_insert BEFORE INSERT ON standard_recurring_schedules
WHEN NEW.driver_override_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM standard_drivers WHERE id=NEW.driver_override_id AND operator_id=NEW.operator_id AND status='active')
BEGIN SELECT RAISE(ABORT,'driver_scope'); END;
CREATE TRIGGER recurring_driver_company_update BEFORE UPDATE OF driver_override_id,operator_id ON standard_recurring_schedules
WHEN NEW.driver_override_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM standard_drivers WHERE id=NEW.driver_override_id AND operator_id=NEW.operator_id AND status='active')
BEGIN SELECT RAISE(ABORT,'driver_scope'); END;
CREATE TRIGGER recurring_explicit_departure_driver BEFORE INSERT ON departures
WHEN NEW.driver_override_id IS NOT NULL AND NEW.suppress_default_driver=0 AND NOT EXISTS(
 SELECT 1 FROM standard_drivers dr JOIN route_offers r ON r.operator_id=dr.operator_id
 WHERE dr.id=NEW.driver_override_id AND r.id=NEW.offer_id AND dr.status='active' AND dr.license_expires_on>=date(NEW.depart_at,'-5 hours'))
BEGIN SELECT RAISE(ABORT,'driver_scope'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0041_recurring_drivers');
