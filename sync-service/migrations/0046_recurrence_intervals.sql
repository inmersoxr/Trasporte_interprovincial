-- Preserve every existing schedule as interval1; anchor is original Ecuador date.
ALTER TABLE standard_recurring_schedules ADD COLUMN interval_count INTEGER NOT NULL DEFAULT 1 CHECK(interval_count BETWEEN 1 AND 12);
ALTER TABLE standard_recurring_schedules ADD COLUMN anchor_date TEXT CHECK(anchor_date IS NULL OR (anchor_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' AND anchor_date<=start_date));
ALTER TABLE standard_recurring_schedules ADD COLUMN renewal_attempted_at INTEGER NOT NULL DEFAULT 0;
-- Protect cadence even when a prior Worker version tries to renew a new interval.
-- Individual rescheduling remains possible through the authorized UPDATE flow.
CREATE TRIGGER standard_recurring_interval_insert BEFORE INSERT ON departures
WHEN NEW.schedule_id IS NOT NULL AND EXISTS(
 SELECT 1 FROM standard_recurring_schedules s WHERE s.id=NEW.schedule_id AND s.interval_count>1 AND
 CASE s.frequency
 WHEN 'daily' THEN CAST(julianday(date(NEW.depart_at,'-5 hours'))-julianday(COALESCE(s.anchor_date,s.start_date)) AS INTEGER)%s.interval_count<>0
 WHEN 'weekly' THEN ((CAST(julianday(date(NEW.depart_at,'-5 hours'))-julianday(COALESCE(s.anchor_date,s.start_date)) AS INTEGER)+(CAST(strftime('%w',COALESCE(s.anchor_date,s.start_date)) AS INTEGER)+6)%7)/7)%s.interval_count<>0
 WHEN 'monthly' THEN ((CAST(strftime('%Y',date(NEW.depart_at,'-5 hours')) AS INTEGER)-CAST(strftime('%Y',COALESCE(s.anchor_date,s.start_date)) AS INTEGER))*12+CAST(strftime('%m',date(NEW.depart_at,'-5 hours')) AS INTEGER)-CAST(strftime('%m',COALESCE(s.anchor_date,s.start_date)) AS INTEGER))%s.interval_count<>0
 ELSE 1 END)
BEGIN SELECT RAISE(ABORT,'recurrence_interval_invalid'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0046_recurrence_intervals');
