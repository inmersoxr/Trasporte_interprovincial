-- Execution facts belong to the existing service; the fleet odometer remains shared.
ALTER TABLE standard_tracking ADD COLUMN execution_vehicle_id TEXT REFERENCES vehicles(id);
ALTER TABLE standard_tracking ADD COLUMN started_by TEXT REFERENCES users(id);
ALTER TABLE standard_tracking ADD COLUMN finished_by TEXT REFERENCES users(id);
ALTER TABLE standard_tracking ADD COLUMN started_at INTEGER;
ALTER TABLE standard_tracking ADD COLUMN finished_at INTEGER;
ALTER TABLE standard_tracking ADD COLUMN prepared_at INTEGER;
ALTER TABLE standard_tracking ADD COLUMN initial_odometer_km INTEGER CHECK(initial_odometer_km BETWEEN 0 AND 10000000);
ALTER TABLE standard_tracking ADD COLUMN final_odometer_km INTEGER CHECK(final_odometer_km BETWEEN 0 AND 10000000 AND (initial_odometer_km IS NULL OR final_odometer_km>=initial_odometer_km));
ALTER TABLE standard_tracking ADD COLUMN initial_odometer_note TEXT;
ALTER TABLE standard_tracking ADD COLUMN final_odometer_note TEXT;
ALTER TABLE standard_tracking ADD COLUMN finish_command_id TEXT;
CREATE INDEX standard_execution_vehicle ON standard_tracking(execution_vehicle_id,started_at);
-- A dispatch/reassignment between the HTTP read and the transaction must roll back start.
CREATE TRIGGER standard_execution_vehicle_guard BEFORE INSERT ON standard_tracking WHEN NEW.execution_vehicle_id IS NOT NULL AND NEW.execution_vehicle_id IS NOT COALESCE((SELECT vehicle_id FROM departures WHERE id=NEW.departure_id),(SELECT vehicle_id FROM standard_booking_details WHERE booking_id=NEW.booking_id),(SELECT vehicle_id FROM standard_custom_bookings WHERE id=NEW.custom_booking_id))
BEGIN SELECT RAISE(ABORT,'execution_vehicle_changed'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0049_service_execution');
