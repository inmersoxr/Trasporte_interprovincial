ALTER TABLE conecta_bookings ADD COLUMN schedule_revision INTEGER NOT NULL DEFAULT 1;

CREATE TRIGGER conecta_booking_slot_removed AFTER DELETE ON conecta_booking_slots
WHEN EXISTS(SELECT 1 FROM conecta_bookings WHERE id=OLD.booking_id AND state='confirmed')
BEGIN
 UPDATE conecta_slots SET reserved=reserved-(SELECT quantity FROM conecta_bookings WHERE id=OLD.booking_id)
 WHERE service_id=OLD.service_id AND starts_at=OLD.starts_at;
END;

INSERT INTO schema_migrations(version) VALUES ('0065_conecta_reschedule');
