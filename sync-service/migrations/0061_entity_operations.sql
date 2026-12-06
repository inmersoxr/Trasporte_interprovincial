-- Separate outbox for the verified CONECTA operations space. No names, passenger IDs,
-- contact information, addresses, QR codes, amounts, GPS, license numbers or plates.
CREATE TABLE entity_operations_outbox (
 seq INTEGER PRIMARY KEY AUTOINCREMENT,
 payload TEXT NOT NULL CHECK(json_valid(payload)),
 request_id TEXT UNIQUE
);

CREATE TABLE entity_operations_changes (
 namespace TEXT NOT NULL,
 key TEXT NOT NULL
);

CREATE TABLE entity_operations_links (
 source_ns TEXT NOT NULL, source_key TEXT NOT NULL,
 kind TEXT NOT NULL, target_ns TEXT NOT NULL, target_key TEXT NOT NULL,
 starts INTEGER NOT NULL, ends INTEGER,
 PRIMARY KEY(source_ns,source_key,kind,target_ns,target_key)
);

CREATE VIEW entity_operations_records_0(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:organization',id,'Organization',json_object(),
 json_object('status',status) FROM operators
UNION ALL
SELECT 'conecta:vehicle',id,'Vehicle',json_object('class',type,'capacity',capacity),
 json_object('status',status) FROM vehicles;

CREATE VIEW entity_operations_records_1(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:driver',id,'Driver',json_object(),
 json_object('status',status,'revision',revision) FROM standard_drivers
UNION ALL
SELECT 'conecta:route',id,'TransportRoute',json_object('origin',origin,'destination',destination,'serviceType',service_type),
 json_object('active',active) FROM route_offers;

CREATE VIEW entity_operations_records_2(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:departure',id,'Departure',json_object('startsAt',depart_at),
 json_object('status',status,'revision',revision) FROM departures
UNION ALL
SELECT 'conecta:transportbooking',id,'TransportBooking',json_object('mode',mode,'serviceAt',service_at),
 json_object('status',status,'passengers',passenger_count) FROM bookings;

CREATE VIEW entity_operations_records_3(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:privatebooking',id,'PrivateTransportBooking',json_object('serviceAt',service_at),
 json_object('status',status,'boarded',boarded_at IS NOT NULL) FROM standard_custom_bookings
UNION ALL
SELECT 'conecta:execution',id,'TripExecution',json_object(),
 json_object('status',service_status,'revision',revision) FROM standard_tracking;

CREATE VIEW entity_operations_records_4(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:service',id,'TourismService',json_object('kind',kind),
 json_object('status',state) FROM conecta_services
UNION ALL
SELECT 'conecta:slot',service_id||'/'||starts_at,'TourismSlot',json_object('startsAt',starts_at),
 json_object('capacity',capacity,'available',capacity-reserved) FROM conecta_slots;

CREATE VIEW entity_operations_records_5(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:tourismbooking',id,'TourismBooking',json_object(),
 json_object('status',state,'quantity',quantity) FROM conecta_bookings
UNION ALL
SELECT 'conecta:room',id,'Room',json_object(),
 json_object('status',state) FROM conecta_rooms;

CREATE VIEW entity_operations_records_6(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:resource',id,'TourismResource',json_object('kind',kind),
 json_object() FROM conecta_resources
UNION ALL
SELECT 'conecta:operationalplace',id,'DirectoryPlace',json_object('kind',kind),
 json_object('status',state,'revision',revision) FROM conecta_entities;

CREATE VIEW entity_operations_records_7(namespace,key,entity_type,attributes,state) AS
SELECT * FROM entity_operations_records_0
UNION ALL
SELECT * FROM entity_operations_records_1;

CREATE VIEW entity_operations_records_8(namespace,key,entity_type,attributes,state) AS
SELECT * FROM entity_operations_records_2
UNION ALL
SELECT * FROM entity_operations_records_3;

CREATE VIEW entity_operations_records_9(namespace,key,entity_type,attributes,state) AS
SELECT * FROM entity_operations_records_4
UNION ALL
SELECT * FROM entity_operations_records_5;

CREATE VIEW entity_operations_records_10(namespace,key,entity_type,attributes,state) AS
SELECT * FROM entity_operations_records_7
UNION ALL
SELECT * FROM entity_operations_records_8;

CREATE VIEW entity_operations_records_11(namespace,key,entity_type,attributes,state) AS
SELECT * FROM entity_operations_records_9
UNION ALL
SELECT * FROM entity_operations_records_6;

CREATE VIEW entity_operations_transport_and_tourism(namespace,key,entity_type,attributes,state) AS
SELECT * FROM entity_operations_records_10
UNION ALL
SELECT * FROM entity_operations_records_11;

CREATE VIEW entity_operations_people(namespace,key,entity_type,attributes,state) AS
SELECT 'conecta:employee',id,'Employee',json_object(),json_object('status',status,'revision',revision) FROM premium_employees
UNION ALL
SELECT 'conecta:passenger',booking_id||'/'||position,'PassengerAssignment',json_object(),
 json_object('boarded',boarded_at IS NOT NULL,'cancelled',cancelled_at IS NOT NULL) FROM standard_passengers;

CREATE VIEW entity_operations_records(namespace,key,entity_type,attributes,state) AS
SELECT * FROM entity_operations_transport_and_tourism
UNION ALL
SELECT * FROM entity_operations_people;

CREATE VIEW entity_operations_links_0(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:vehicle',id,'operated_by','conecta:organization',operator_id FROM vehicles
UNION ALL
SELECT 'conecta:driver',id,'belongs_to','conecta:organization',operator_id FROM standard_drivers;

CREATE VIEW entity_operations_links_1(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:route',id,'operated_by','conecta:organization',operator_id FROM route_offers
UNION ALL
SELECT 'conecta:departure',id,'follows_route','conecta:route',offer_id FROM departures;

CREATE VIEW entity_operations_links_2(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:departure',id,'uses_vehicle','conecta:vehicle',vehicle_id FROM departures
UNION ALL
SELECT 'conecta:departure',departure_id,'assigned_driver','conecta:driver',driver_id FROM standard_departure_drivers;

CREATE VIEW entity_operations_links_3(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:transportbooking',id,'books_route','conecta:route',offer_id FROM bookings
UNION ALL
SELECT 'conecta:transportbooking',id,'books_departure','conecta:departure',departure_id FROM bookings WHERE departure_id IS NOT NULL;

CREATE VIEW entity_operations_links_4(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:privatebooking',id,'operated_by','conecta:organization',operator_id FROM standard_custom_bookings
UNION ALL
SELECT 'conecta:privatebooking',id,'uses_vehicle','conecta:vehicle',vehicle_id FROM standard_custom_bookings;

CREATE VIEW entity_operations_links_5(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:execution',id,'executes_departure','conecta:departure',departure_id FROM standard_tracking WHERE departure_id IS NOT NULL
UNION ALL
SELECT 'conecta:execution',id,'executes_booking','conecta:transportbooking',booking_id FROM standard_tracking WHERE booking_id IS NOT NULL;

CREATE VIEW entity_operations_links_6(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:execution',id,'executes_booking','conecta:privatebooking',custom_booking_id FROM standard_tracking WHERE custom_booking_id IS NOT NULL
UNION ALL
SELECT 'conecta:service',id,'offered_at','conecta:operationalplace',entity_id FROM conecta_services;

CREATE VIEW entity_operations_links_7(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:slot',service_id||'/'||starts_at,'inventory_of','conecta:service',service_id FROM conecta_slots
UNION ALL
SELECT 'conecta:tourismbooking',id,'books_service','conecta:service',service_id FROM conecta_bookings;

CREATE VIEW entity_operations_links_8(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:tourismbooking',booking_id,'consumes_slot','conecta:slot',service_id||'/'||starts_at FROM conecta_booking_slots
UNION ALL
SELECT 'conecta:room',id,'inventory_of','conecta:service',service_id FROM conecta_rooms;

CREATE VIEW entity_operations_links_9(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:resource',id,'used_at','conecta:operationalplace',entity_id FROM conecta_resources
UNION ALL
SELECT 'conecta:operationalplace',id,'managed_by','conecta:organization',operator_id FROM conecta_entities WHERE operator_id IS NOT NULL;

CREATE VIEW entity_operations_links_10(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_0
UNION ALL
SELECT * FROM entity_operations_links_1;

CREATE VIEW entity_operations_links_11(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_2
UNION ALL
SELECT * FROM entity_operations_links_3;

CREATE VIEW entity_operations_links_12(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_4
UNION ALL
SELECT * FROM entity_operations_links_5;

CREATE VIEW entity_operations_links_13(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_6
UNION ALL
SELECT * FROM entity_operations_links_7;

CREATE VIEW entity_operations_links_14(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_8
UNION ALL
SELECT * FROM entity_operations_links_9;

CREATE VIEW entity_operations_links_15(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_10
UNION ALL
SELECT * FROM entity_operations_links_11;

CREATE VIEW entity_operations_links_16(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_12
UNION ALL
SELECT * FROM entity_operations_links_13;

CREATE VIEW entity_operations_links_17(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_14
UNION ALL
SELECT 'conecta:tourismbooking',booking_id,'assigned_room','conecta:room',room_id FROM conecta_stays WHERE released_at IS NULL;

CREATE VIEW entity_operations_links_18(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_15
UNION ALL
SELECT * FROM entity_operations_links_16;

CREATE VIEW entity_operations_base_links(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_links_18
UNION ALL
SELECT * FROM entity_operations_links_17;

CREATE VIEW entity_operations_staff_and_passenger_links(source_ns,source_key,kind,target_ns,target_key) AS
SELECT 'conecta:employee',id,'belongs_to','conecta:organization',operator_id FROM premium_employees
UNION ALL
SELECT 'conecta:passenger',booking_id||'/'||position,'boards_with','conecta:transportbooking',booking_id FROM standard_passengers;

CREATE VIEW entity_operations_extended_links AS
SELECT * FROM entity_operations_staff_and_passenger_links
UNION ALL
SELECT 'conecta:departure',departure_id,'assigned_staff','conecta:employee',employee_id FROM standard_departure_staff;

CREATE VIEW entity_operations_current_links(source_ns,source_key,kind,target_ns,target_key) AS
SELECT * FROM entity_operations_base_links
UNION ALL
SELECT * FROM entity_operations_extended_links;

CREATE VIEW entity_operations_entities AS
SELECT namespace,key,json_object('namespace',namespace,'key',key,'type',entity_type,
 'attributes',json(attributes),'state',json(state)) AS record
FROM entity_operations_records;

CREATE VIEW entity_operations_relation_payload AS
SELECT source_ns,source_key,kind,target_ns,target_key,json_object(
 'source',json_object('namespace',source_ns,'key',source_key),
 'target',json_object('namespace',target_ns,'key',target_key),
 'type',kind,'valid_from',strftime('%Y-%m-%dT%H:%M:%fZ',starts/1000.0,'unixepoch'),
 'valid_to',strftime('%Y-%m-%dT%H:%M:%fZ',ends/1000.0,'unixepoch')) AS record
FROM entity_operations_links;

CREATE TRIGGER entity_operations_link_start AFTER INSERT ON entity_operations_links
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('relations',json_array(json(record))) FROM entity_operations_relation_payload
 WHERE source_ns=NEW.source_ns AND source_key=NEW.source_key AND kind=NEW.kind
 AND target_ns=NEW.target_ns AND target_key=NEW.target_key;
END;

CREATE TRIGGER entity_operations_link_update AFTER UPDATE ON entity_operations_links
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('relations',json_array(json(record))) FROM entity_operations_relation_payload
 WHERE source_ns=NEW.source_ns AND source_key=NEW.source_key AND kind=NEW.kind
 AND target_ns=NEW.target_ns AND target_key=NEW.target_key;
END;

-- Snapshot the affected record and its current references before publishing their links.
CREATE TRIGGER entity_operations_project AFTER INSERT ON entity_operations_changes
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT json_object('entities',json_group_array(json(record))) FROM entity_operations_entities e
 WHERE (e.namespace=NEW.namespace AND e.key=NEW.key) OR (e.namespace,e.key) IN (
   SELECT target_ns,target_key FROM entity_operations_current_links
   WHERE source_ns=NEW.namespace AND source_key=NEW.key
 ) HAVING count(*)>0;

 UPDATE entity_operations_links SET ends=max(starts+1,CAST(unixepoch('subsec')*1000 AS INTEGER))
 WHERE source_ns=NEW.namespace AND source_key=NEW.key AND ends IS NULL
 AND (kind,target_ns,target_key) NOT IN (
   SELECT kind,target_ns,target_key FROM entity_operations_current_links
   WHERE source_ns=NEW.namespace AND source_key=NEW.key
 );

 INSERT INTO entity_operations_links(source_ns,source_key,kind,target_ns,target_key,starts)
 SELECT source_ns,source_key,kind,target_ns,target_key,CAST(unixepoch('subsec')*1000 AS INTEGER)
 FROM entity_operations_current_links WHERE source_ns=NEW.namespace AND source_key=NEW.key
 ON CONFLICT(source_ns,source_key,kind,target_ns,target_key) DO UPDATE
 SET starts=max(excluded.starts,entity_operations_links.ends+1),ends=NULL
 WHERE entity_operations_links.ends IS NOT NULL;

 DELETE FROM entity_operations_changes WHERE rowid=NEW.rowid;
END;


CREATE TRIGGER entity_operations_organization_insert AFTER INSERT ON operators
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:organization',NEW.id);
END;
CREATE TRIGGER entity_operations_organization_update AFTER UPDATE ON operators
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:organization',NEW.id);
END;

CREATE TRIGGER entity_operations_vehicle_insert AFTER INSERT ON vehicles
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:vehicle',NEW.id);
END;
CREATE TRIGGER entity_operations_vehicle_update AFTER UPDATE ON vehicles
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:vehicle',NEW.id);
END;

CREATE TRIGGER entity_operations_driver_insert AFTER INSERT ON standard_drivers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:driver',NEW.id);
END;
CREATE TRIGGER entity_operations_driver_update AFTER UPDATE ON standard_drivers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:driver',NEW.id);
END;

CREATE TRIGGER entity_operations_route_insert AFTER INSERT ON route_offers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:route',NEW.id);
END;
CREATE TRIGGER entity_operations_route_update AFTER UPDATE ON route_offers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:route',NEW.id);
END;

CREATE TRIGGER entity_operations_departure_insert AFTER INSERT ON departures
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',NEW.id);
END;
CREATE TRIGGER entity_operations_departure_update AFTER UPDATE ON departures
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',NEW.id);
END;

CREATE TRIGGER entity_operations_transportbooking_insert AFTER INSERT ON bookings
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:transportbooking',NEW.id);
END;
CREATE TRIGGER entity_operations_transportbooking_update AFTER UPDATE ON bookings
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:transportbooking',NEW.id);
END;

CREATE TRIGGER entity_operations_privatebooking_insert AFTER INSERT ON standard_custom_bookings
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:privatebooking',NEW.id);
END;
CREATE TRIGGER entity_operations_privatebooking_update AFTER UPDATE ON standard_custom_bookings
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:privatebooking',NEW.id);
END;

CREATE TRIGGER entity_operations_execution_insert AFTER INSERT ON standard_tracking
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:execution',NEW.id);
END;
CREATE TRIGGER entity_operations_execution_update AFTER UPDATE ON standard_tracking
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:execution',NEW.id);
END;

CREATE TRIGGER entity_operations_service_insert AFTER INSERT ON conecta_services
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:service',NEW.id);
END;
CREATE TRIGGER entity_operations_service_update AFTER UPDATE ON conecta_services
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:service',NEW.id);
END;

CREATE TRIGGER entity_operations_slot_insert AFTER INSERT ON conecta_slots
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:slot',NEW.service_id||'/'||NEW.starts_at);
END;
CREATE TRIGGER entity_operations_slot_update AFTER UPDATE ON conecta_slots
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:slot',NEW.service_id||'/'||NEW.starts_at);
END;

CREATE TRIGGER entity_operations_tourismbooking_insert AFTER INSERT ON conecta_bookings
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',NEW.id);
END;
CREATE TRIGGER entity_operations_tourismbooking_update AFTER UPDATE ON conecta_bookings
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',NEW.id);
END;

CREATE TRIGGER entity_operations_room_insert AFTER INSERT ON conecta_rooms
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:room',NEW.id);
END;
CREATE TRIGGER entity_operations_room_update AFTER UPDATE ON conecta_rooms
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:room',NEW.id);
END;

CREATE TRIGGER entity_operations_resource_insert AFTER INSERT ON conecta_resources
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:resource',NEW.id);
END;
CREATE TRIGGER entity_operations_resource_update AFTER UPDATE ON conecta_resources
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:resource',NEW.id);
END;

CREATE TRIGGER entity_operations_operationalplace_insert AFTER INSERT ON conecta_entities
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:operationalplace',NEW.id);
END;
CREATE TRIGGER entity_operations_operationalplace_update AFTER UPDATE ON conecta_entities
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:operationalplace',NEW.id);
END;

CREATE TRIGGER entity_operations_standard_departure_drivers_insert AFTER INSERT ON standard_departure_drivers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',NEW.departure_id);
END;

CREATE TRIGGER entity_operations_standard_departure_drivers_update AFTER UPDATE ON standard_departure_drivers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',NEW.departure_id);
END;

CREATE TRIGGER entity_operations_standard_departure_drivers_delete AFTER DELETE ON standard_departure_drivers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',OLD.departure_id);
END;

CREATE TRIGGER entity_operations_conecta_booking_slots_insert AFTER INSERT ON conecta_booking_slots
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',NEW.booking_id);
END;

CREATE TRIGGER entity_operations_conecta_booking_slots_update AFTER UPDATE ON conecta_booking_slots
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',NEW.booking_id);
END;

CREATE TRIGGER entity_operations_conecta_booking_slots_delete AFTER DELETE ON conecta_booking_slots
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',OLD.booking_id);
END;

CREATE TRIGGER entity_operations_conecta_stays_insert AFTER INSERT ON conecta_stays
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',NEW.booking_id);
END;

CREATE TRIGGER entity_operations_conecta_stays_update AFTER UPDATE ON conecta_stays
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',NEW.booking_id);
END;

CREATE TRIGGER entity_operations_conecta_stays_delete AFTER DELETE ON conecta_stays
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:tourismbooking',OLD.booking_id);
END;

CREATE TRIGGER entity_operations_premium_employees_insert AFTER INSERT ON premium_employees
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:employee',NEW.id);
END;

CREATE TRIGGER entity_operations_premium_employees_update AFTER UPDATE ON premium_employees
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:employee',NEW.id);
END;

CREATE TRIGGER entity_operations_standard_passengers_insert AFTER INSERT ON standard_passengers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:passenger',NEW.booking_id||'/'||NEW.position);
END;

CREATE TRIGGER entity_operations_standard_passengers_update AFTER UPDATE ON standard_passengers
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:passenger',NEW.booking_id||'/'||NEW.position);
END;

CREATE TRIGGER entity_operations_standard_departure_staff_insert AFTER INSERT ON standard_departure_staff
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',NEW.departure_id);
END;

CREATE TRIGGER entity_operations_standard_departure_staff_update AFTER UPDATE ON standard_departure_staff
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',NEW.departure_id);
END;

CREATE TRIGGER entity_operations_standard_departure_staff_delete AFTER DELETE ON standard_departure_staff
BEGIN
 INSERT INTO entity_operations_changes VALUES('conecta:departure',OLD.departure_id);
END;

-- Resume bounded initial loading independently from the migration transaction.
CREATE TABLE entity_operations_initial_load (
 singleton INTEGER PRIMARY KEY CHECK(singleton=1),
 cursor_ns TEXT NOT NULL DEFAULT '',
 cursor_key TEXT NOT NULL DEFAULT '',
 done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0,1))
);
INSERT INTO entity_operations_initial_load(singleton) VALUES(1);
INSERT INTO schema_migrations(version) VALUES ('0061_entity_operations');
