-- Vehicle ownership is a business record, independent from application access.
CREATE TABLE standard_vehicle_owners(
 id TEXT PRIMARY KEY,operator_id TEXT NOT NULL REFERENCES operators(id),
 driver_id TEXT REFERENCES standard_drivers(id),full_name TEXT,identity_number TEXT,phone TEXT,
 email TEXT NOT NULL DEFAULT '',address TEXT NOT NULL DEFAULT '',notes TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'active' CHECK(status IN('active','inactive')),
 revision INTEGER NOT NULL DEFAULT 1,last_nonce TEXT NOT NULL DEFAULT '',created_at INTEGER NOT NULL,
 CHECK(driver_id IS NOT NULL OR (full_name IS NOT NULL AND length(full_name)>=2)));
CREATE UNIQUE INDEX vehicle_owner_driver ON standard_vehicle_owners(operator_id,driver_id) WHERE driver_id IS NOT NULL;
CREATE UNIQUE INDEX vehicle_owner_identity ON standard_vehicle_owners(operator_id,identity_number) WHERE identity_number IS NOT NULL AND identity_number<>'';
CREATE TRIGGER vehicle_owner_driver_scope_insert BEFORE INSERT ON standard_vehicle_owners WHEN NEW.driver_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM standard_drivers WHERE id=NEW.driver_id AND operator_id=NEW.operator_id) BEGIN SELECT RAISE(ABORT,'owner_driver_scope'); END;
CREATE TRIGGER vehicle_owner_driver_scope_update BEFORE UPDATE OF driver_id,operator_id ON standard_vehicle_owners WHEN NEW.driver_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM standard_drivers WHERE id=NEW.driver_id AND operator_id=NEW.operator_id) BEGIN SELECT RAISE(ABORT,'owner_driver_scope'); END;
CREATE TABLE standard_vehicle_owner_links(
 id TEXT PRIMARY KEY,operator_id TEXT NOT NULL REFERENCES operators(id),owner_id TEXT NOT NULL REFERENCES standard_vehicle_owners(id),
 vehicle_id TEXT NOT NULL REFERENCES vehicles(id),starts_at INTEGER NOT NULL,ends_at INTEGER,
 assigned_by TEXT NOT NULL REFERENCES users(id),CHECK(ends_at IS NULL OR ends_at>=starts_at));
CREATE UNIQUE INDEX current_vehicle_owner ON standard_vehicle_owner_links(owner_id,vehicle_id) WHERE ends_at IS NULL;
CREATE INDEX vehicle_owner_links_company ON standard_vehicle_owner_links(operator_id,owner_id,ends_at);
CREATE TRIGGER vehicle_owner_link_scope_insert BEFORE INSERT ON standard_vehicle_owner_links WHEN NOT EXISTS(SELECT 1 FROM standard_vehicle_owners o JOIN vehicles v ON v.operator_id=o.operator_id WHERE o.id=NEW.owner_id AND o.operator_id=NEW.operator_id AND v.id=NEW.vehicle_id AND o.status='active') BEGIN SELECT RAISE(ABORT,'owner_vehicle_scope'); END;
CREATE TRIGGER vehicle_owner_link_scope_update BEFORE UPDATE OF owner_id,vehicle_id,operator_id ON standard_vehicle_owner_links WHEN NOT EXISTS(SELECT 1 FROM standard_vehicle_owners o JOIN vehicles v ON v.operator_id=o.operator_id WHERE o.id=NEW.owner_id AND o.operator_id=NEW.operator_id AND v.id=NEW.vehicle_id) BEGIN SELECT RAISE(ABORT,'owner_vehicle_scope'); END;
CREATE TRIGGER vehicle_owner_company_immutable BEFORE UPDATE OF operator_id ON standard_vehicle_owners WHEN NEW.operator_id<>OLD.operator_id BEGIN SELECT RAISE(ABORT,'owner_vehicle_scope'); END;
CREATE TRIGGER vehicle_owner_link_identity_immutable BEFORE UPDATE OF owner_id,vehicle_id,operator_id ON standard_vehicle_owner_links WHEN NEW.owner_id<>OLD.owner_id OR NEW.vehicle_id<>OLD.vehicle_id OR NEW.operator_id<>OLD.operator_id BEGIN SELECT RAISE(ABORT,'owner_vehicle_scope'); END;
CREATE TABLE standard_vehicle_owner_events(id TEXT PRIMARY KEY,operator_id TEXT NOT NULL REFERENCES operators(id),owner_id TEXT NOT NULL REFERENCES standard_vehicle_owners(id),actor_id TEXT NOT NULL REFERENCES users(id),revision INTEGER NOT NULL,event TEXT NOT NULL,created_at INTEGER NOT NULL);
INSERT OR IGNORE INTO schema_migrations(version) VALUES('0042_vehicle_owners');
