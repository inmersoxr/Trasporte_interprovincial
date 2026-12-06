# Estado operativo · CONECTA

Rama `codex/cloudflare-standard-junior` en `/workspace/rutasec-active`. La base `dcfa4f2` incorpora la planificación de la etapa posterior de Premium Inteligente y UX. Se preservan Standard, Premium, el mockup V2 y los despliegues históricos.

## Cierre funcional y siete territorios · EN PRUEBAS

Prioridades 1–4 de la [auditoría del 6 de diciembre](docs/CONECTA_AUDITORIA_INTEGRAL.md). Recepción registra ventas y entradas con QR en el inventario común. Los paquetes se trasladan entre salidas compatibles en una transacción con revisión e historial. El itinerario integra transporte, reservas, paquetes y compras con paginación por cuenta. El boleto ajusta recomendaciones según el estado de viaje y una estancia vigente.

Los siete pilotos son Baños, Manta, Cuenca, Guayaquil, Quito, Puyo y Macas. Cada uno tiene siete fichas relacionadas, transporte de demostración, horarios, equipos, cupos, campañas, experiencias y paquetes. Administración conserva el alta de ciudades, entidades, relaciones, servicios, franjas y anuncios desde la consola. El comercio comparte inventario entre la web y el mostrador. El GAD y la empresa leen cifras de su ámbito. La medición de anuncios distingue impresiones, clics y operaciones atribuidas.

Las migraciones 0067 y 0068 amplían D1. El cargador de desarrollo solo añade datos demo faltantes con claves estables y se ejecuta en lotes por territorio. Las pruebas dirigidas verificaron conflictos y rollback de paquetes, permisos y QR, competencia por existencias, atribución, paginación y navegación de los siete pilotos a 390 y 1280 px. [Prueba integrada](cloudflare-dev/tests/conecta-closure.test.mjs).

La publicación usa [Cloudflare Pages de desarrollo](https://conecta-rutasec-dev.pages.dev/standard/) y [administración de desarrollo](https://rutasec-admin-dev.drbrownlabs.workers.dev/conecta). La versión anterior `6085fa3` permanece documentada con health `conecta-promotions-v1` y esquema 0066. El incremento comprueba `conecta-seven-pilots-v1`, esquema 0068 y pagos deshabilitados. La evidencia tras publicación se registra en la auditoría.

## Integraciones y aceptación externa

D1 mantiene la autoridad transaccional y los buzones de Entity Core. La publicación y el sincronizador conservan el contrato con Scorpio, PostGIS y Núcleo. El enlace en Cloudflare requiere un Core HTTPS y credenciales separadas de directorio y operaciones. La verificación real de identidad, los controles privilegiados y el piloto físico se registran por separado. [Contratos y pruebas previas](docs/PROPUESTA_INTEGRACION_ENTITY.md) · [Aceptación](docs/FINAL_ACCEPTANCE.md).
