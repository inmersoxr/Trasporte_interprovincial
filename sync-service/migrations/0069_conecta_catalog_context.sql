CREATE VIEW conecta_catalog_context(namespace,key,payload) AS
SELECT 'conecta:product',p.id,json_object('entities',json_array(
 json(e.record),json_object('namespace','conecta:product','key',p.id,'type','ShopProduct',
 'attributes',json_object('place',p.entity_id),'state',json_object('available',p.available,'active',p.active,'revision',p.revision))),
 'relations',json_array(json_object('source',json_object('namespace','conecta:product','key',p.id),
 'type','offered_at','target',json_object('namespace','conecta:operationalplace','key',p.entity_id))))
FROM conecta_products p JOIN entity_operations_entities e ON e.namespace='conecta:operationalplace' AND e.key=p.entity_id
UNION ALL
SELECT 'conecta:package',p.id,json_object('entities',json_array(
 json(e.record),json_object('namespace','conecta:package','key',p.id,'type','TourPackage',
 'attributes',json_object('agency',p.agency_id),'state',json_object('status',p.state,'available',p.capacity-p.reserved,'revision',p.revision))),
 'relations',json_array(json_object('source',json_object('namespace','conecta:package','key',p.id),
 'type','offered_at','target',json_object('namespace','conecta:operationalplace','key',p.agency_id))))
FROM conecta_packages p JOIN entity_operations_entities e ON e.namespace='conecta:operationalplace' AND e.key=p.agency_id;

CREATE TRIGGER conecta_product_context_create AFTER INSERT ON conecta_products
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT payload FROM conecta_catalog_context WHERE namespace='conecta:product' AND key=NEW.id;
END;

CREATE TRIGGER conecta_product_context_edit AFTER UPDATE OF revision ON conecta_products
WHEN OLD.active<>NEW.active OR OLD.available<>NEW.available
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT payload FROM conecta_catalog_context WHERE namespace='conecta:product' AND key=NEW.id;
END;

CREATE TRIGGER conecta_package_context_create AFTER INSERT ON conecta_packages
WHEN NEW.agency_id IS NOT NULL AND NEW.state='published'
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT payload FROM conecta_catalog_context WHERE namespace='conecta:package' AND key=NEW.id;
END;

CREATE TRIGGER conecta_package_context_edit AFTER UPDATE OF revision,reserved ON conecta_packages
WHEN NEW.agency_id IS NOT NULL AND (NEW.state='published' OR OLD.state='published')
BEGIN
 INSERT INTO entity_operations_outbox(payload)
 SELECT payload FROM conecta_catalog_context WHERE namespace='conecta:package' AND key=NEW.id;
END;

INSERT INTO entity_operations_outbox(payload)
SELECT payload FROM conecta_catalog_context WHERE namespace='conecta:product'
 UNION ALL SELECT c.payload FROM conecta_catalog_context c JOIN conecta_packages p ON p.id=c.key
 WHERE c.namespace='conecta:package' AND p.state='published';

INSERT INTO schema_migrations(version) VALUES ('0069_conecta_catalog_context');
