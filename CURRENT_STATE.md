# Estado operativo · RutasEC

Rama codex/cloudflare-standard-junior. Checkout /workspace/rutasec-active. La instrucción vigente del propietario reanuda los cinco bloques de Conecta Ecuador tras la auditoría de transporte. Se conserva el bloque Conecta publicado en la base 854a490 y se recuperó el trabajo posterior desde el stash local «Conecta Ecuador: pausa solicitada, roles y habitaciones en progreso». V1/V2, main y Pages quedan fuera del alcance.

## Auditoría de transporte · VALIDADA en software

Alcance B1–B5, GROUND, identidad, roles, reservas y pagos simulados, inventario, ejecución, GPS, empresa, administración y recuperación. Matriz funcional, hallazgos, referencias técnicas y pendientes en [Auditoría de transporte](docs/TRANSPORT_SECURITY_AUDIT.md). Base funcional dc7842f y documentación 2018671. El cierre previo de transporte publicó 145 pruebas backend y 11 suites de navegador bajo Actions 47450558200. La base con Conecta estaba desplegada según health con D1/R2, esquema 0055 y pagos deshabilitados.

## Endurecimiento implementado

- Manifiestos e historial autorizados por capacidades efectivas y asignación. Estado operativo con el mismo alcance que GPS. Pruebas de roles mixtos, boletos ajenos, sesiones sin acceso y QR hasta 100 posiciones.
- Autorización de cancelación y cambios en la transacción. En 0058, guardas de pago simulado uno por reserva, importes y eventos inmutables y recibo central preservado al anular. Conserva los números 0056 y 0057 del trabajo Conecta.
- Cabeceras de seguridad para las vistas principales de Cloudflare y JSON de la API. GitHub Pages histórico fuera del build.

## Verificación y dependencias

Fuente d25fc4d. Local, 12 dirigidas aprobadas y cero alertas de npm. CI 47496672989, 146 casos de backend y 11 suites de navegador aprobados. La migración se aplicó en el primer intento de despliegue y el Worker se publicó en el reintento tras un 504 de Cloudflare. Health transport-security-v1, esquema 0058, D1/R2 operativos y pagos deshabilitados. Seis rutas con cabeceras nuevas, seis recursos iguales al build y hash de Pages preservado. Evidencia en [deployment.json](docs/evidence/transport-security/deployment.json). La comprobación remota usó respuestas públicas de solo lectura.

Configuración real de correo y Google ausente en la consulta pública. MFA, verificación de teléfono, conciliación real, SRI, revisión Senior y piloto físico siguen pendientes. Ver los criterios concretos en la auditoría y [FINAL_ACCEPTANCE](docs/FINAL_ACCEPTANCE.md). La siguiente aceptación de seguridad depende de configurar identidad y MFA, revisar los registros históricos y validar el circuito con operadoras y equipos reales. Conecta continúa según la planificación aprobada.


## Conecta Ecuador · EN DESARROLLO

Bloques 1 a 5 y criterios actualizados en [Conecta Ecuador](docs/CONECTA_ECUADOR.md). Se recuperaron los roles de servicio, el inventario de habitaciones y el circuito recepción, estancia, salida y limpieza. Se conservaron las guardas de transporte durante la resolución de conflictos. El itinerario integrado, los espacios específicos, los paquetes de agencia y la promoción territorial se incorporaron por bloques con evidencia separada.

Avance local adicional con 0059. Fichas de restaurante y agencia con inventario de recursos de mesa, menú y guías. El itinerario reúne reservas turísticas y de transporte por fecha. Cuatro pruebas dirigidas aprobadas y compilación local comprobada. Pendiente aceptación en navegador, flujo completo de gastronomía y agencias y despliegue.

Revisión directa de V2 en Chromium y del modelo de operaciones. [Matriz de paridad V2](docs/CONECTA_PARIDAD_V2.md) identifica pantalla, acción, resultado y conexión real en cada flujo. Usar esta matriz para adaptar las vistas existentes del mockup en los cinco bloques.

## Entity en CONECTA · VALIDADA en entorno temporal

Integración aprobada el 6 de diciembre. El esquema 0060 proyecta fichas públicas. El 0061 proyecta relaciones operativas de transporte y turismo en el espacio privado conectaops con credencial propia, datos mínimos, carga paginada e idempotencia. Núcleo consultó disponibilidad vigente mediante un intermediario de loopback autenticado. Core real, Scorpio 6.0.2, PostgreSQL 17.12 y PostGIS 3.5.2 verificados juntos. Seis comprobaciones HTTP aprobadas. El recorrido boleto, recomendación, última habitación y recepción se verificó con sesiones independientes para Baños y Manta. [Propuesta y evidencia](docs/PROPUESTA_INTEGRACION_ENTITY.md).

El conjunto de pruebas corrió localmente con datos sintéticos. Los Workers publicados siguen usando su versión anterior mientras no se habilite un origen de Entity alcanzable y se configure el acceso de servicio. Los demás recorridos de negocio se detallan en [Conecta Ecuador](docs/CONECTA_ECUADOR.md) y la [matriz de paridad](docs/CONECTA_PARIDAD_V2.md).

Bloque 2 · Comandas, mostrador y operación turística verificados en entorno temporal con 0062. Disponibilidad web y mostrador compartida, gestión de mesas y menú, cocina a cierre, guías versionados y pases por grupo con admisión única. Entity muestra las relaciones privadas de comanda y guía. [Evidencia](docs/CONECTA_ECUADOR.md). Los bloques posteriores, la cámara física y la publicación del Worker se registran por separado.

## Turismo y territorio · VALIDADA en software y desplegada en desarrollo

Migraciones 0063 y 0064, checkout conjunto y cancelación sobre los inventarios existentes. Itinerarios privados, paquetes de agencia con convenios y margen, identificación de paquetes propios por titularidad, alta empresarial, CSV, GAD, campañas y reseñas moderadas. Directorio y portada enlazan fichas publicadas. Pruebas dirigidas verifican cancelación, segregación, checkout de navegador y grafo de paquetes en Entity Core real. Baños y Manta verificados con cuentas distintas; Manta incluye paquete gastronómico y turístico. [Alcance y resultados](docs/CONECTA_ECUADOR.md). El origen temporal de Entity vive fuera del Worker remoto y no está habilitado para recibir llamadas desde éste.

Despliegue del commit `8120c3e` aprobado por [Actions 47603371727](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47603371727). La portada y la API de desarrollo respondieron 200. Health confirmó esquema 0064, D1, R2 y pagos deshabilitados. El catálogo remoto todavía devuelve cero fichas públicas, paquetes y campañas. Baños y Manta disponen de datos en las pruebas aisladas. El acceso a `my-packages` sin sesión devuelve 401.

### Pilotos publicados y cambio de fecha

Carga ficticia de Baños y Manta habilitada en el Worker de desarrollo, con campañas en cabecera, fotos ilustrativas, recursos empresariales y cupos de D1. Migración 0065 y cambio de fecha con inventario atómico, mismo pase y versión. Despliegue separado en Cloudflare Pages preparado en la rama; comprobar CI y la URL real. Entity Core requiere un origen HTTPS accesible para el publicador remoto. [Detalle](docs/CONECTA_ECUADOR.md).
