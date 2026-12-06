INSERT INTO organization_role_definitions(role,label,capabilities_json,assignable) VALUES
 ('lodging_reception','Recepción de alojamiento','["conecta.hotel.operate"]',1),
 ('restaurant_service','Atención de restaurante','["conecta.restaurant.operate"]',1),
 ('tour_guide','Guía de actividades','["conecta.agency.operate"]',1),
 ('attraction_host','Atención de atractivos','["conecta.attraction.operate"]',1);
INSERT INTO schema_migrations(version) VALUES ('0056_conecta_roles');
