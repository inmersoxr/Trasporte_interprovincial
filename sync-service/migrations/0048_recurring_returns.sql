-- Link ordinary schedules; preserve0045 departure pairs and all prior records.
CREATE TABLE standard_schedule_return_pairs(
 outbound_schedule_id TEXT PRIMARY KEY REFERENCES standard_recurring_schedules(id),
 return_schedule_id TEXT NOT NULL UNIQUE REFERENCES standard_recurring_schedules(id),
 delay_minutes INTEGER NOT NULL CHECK(delay_minutes BETWEEN 1 AND 11519),
 created_by TEXT NOT NULL REFERENCES users(id),
 CHECK(outbound_schedule_id<>return_schedule_id)
);
CREATE TRIGGER schedule_return_pair_scope BEFORE INSERT ON standard_schedule_return_pairs
WHEN NOT EXISTS(
 SELECT 1 FROM standard_recurring_schedules a JOIN standard_recurring_schedules b ON b.id=NEW.return_schedule_id
 JOIN route_offers ar ON ar.id=a.offer_id JOIN route_offers br ON br.id=b.offer_id
 JOIN standard_program_members am ON am.schedule_id=a.id JOIN standard_program_members bm ON bm.schedule_id=b.id
 WHERE a.id=NEW.outbound_schedule_id AND a.operator_id=b.operator_id AND a.vehicle_id=b.vehicle_id
 AND am.group_id=bm.group_id AND am.position=bm.position AND am.leg='outbound' AND bm.leg='return'
 AND ar.origin=br.destination AND ar.destination=br.origin AND ar.service_type='shared' AND br.service_type='shared'
 AND b.auto_renew=0 AND json_array_length(a.times_json)=1 AND json_array_length(b.times_json)=1
 AND NEW.delay_minutes>=a.duration_minutes)
BEGIN SELECT RAISE(ABORT,'schedule_return_pair_scope'); END;
CREATE TRIGGER schedule_return_pair_immutable BEFORE UPDATE ON standard_schedule_return_pairs
BEGIN SELECT RAISE(ABORT,'schedule_return_pair_immutable'); END;
-- A transient marker is inserted and removed inside the same atomic batch.
-- Older Workers cannot silently renew only one leg of a newly paired schedule.
CREATE TABLE standard_schedule_pair_batches(
 outbound_schedule_id TEXT PRIMARY KEY REFERENCES standard_schedule_return_pairs(outbound_schedule_id)
);
CREATE TRIGGER schedule_pair_batch_required BEFORE INSERT ON departures
WHEN EXISTS(SELECT 1 FROM standard_schedule_return_pairs p
 WHERE (p.outbound_schedule_id=NEW.schedule_id OR p.return_schedule_id=NEW.schedule_id)
 AND NOT EXISTS(SELECT 1 FROM standard_schedule_pair_batches b WHERE b.outbound_schedule_id=p.outbound_schedule_id))
BEGIN SELECT RAISE(ABORT,'schedule_pair_batch_required'); END;
CREATE TRIGGER schedule_return_occurrence BEFORE INSERT ON departures
WHEN EXISTS(SELECT 1 FROM standard_schedule_return_pairs p WHERE p.return_schedule_id=NEW.schedule_id
 AND NOT EXISTS(SELECT 1 FROM departures a WHERE a.schedule_id=p.outbound_schedule_id AND a.status<>'cancelled'
 AND CAST(strftime('%s',NEW.depart_at) AS INTEGER)=CAST(strftime('%s',a.depart_at) AS INTEGER)+p.delay_minutes*60))
BEGIN SELECT RAISE(ABORT,'schedule_return_occurrence'); END;
-- Cadence of a return is inherited from actual outbound occurrences, including
-- shifted sparse monthly dates and selected weekdays crossing interval weeks.
DROP TRIGGER standard_recurring_interval_insert;
CREATE TRIGGER standard_recurring_interval_insert BEFORE INSERT ON departures
WHEN NEW.schedule_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM standard_schedule_return_pairs p WHERE p.return_schedule_id=NEW.schedule_id) AND EXISTS(
 SELECT 1 FROM standard_recurring_schedules s WHERE s.id=NEW.schedule_id AND s.interval_count>1 AND
 CASE s.frequency
 WHEN 'daily' THEN CAST(julianday(date(NEW.depart_at,'-5 hours'))-julianday(COALESCE(s.anchor_date,s.start_date)) AS INTEGER)%s.interval_count<>0
 WHEN 'weekly' THEN ((CAST(julianday(date(NEW.depart_at,'-5 hours'))-julianday(COALESCE(s.anchor_date,s.start_date)) AS INTEGER)+(CAST(strftime('%w',COALESCE(s.anchor_date,s.start_date)) AS INTEGER)+6)%7)/7)%s.interval_count<>0
 WHEN 'monthly' THEN ((CAST(strftime('%Y',date(NEW.depart_at,'-5 hours')) AS INTEGER)-CAST(strftime('%Y',COALESCE(s.anchor_date,s.start_date)) AS INTEGER))*12+CAST(strftime('%m',date(NEW.depart_at,'-5 hours')) AS INTEGER)-CAST(strftime('%m',COALESCE(s.anchor_date,s.start_date)) AS INTEGER))%s.interval_count<>0
 ELSE 1 END)
BEGIN SELECT RAISE(ABORT,'recurrence_interval_invalid'); END;
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0048_recurring_returns');
