# Estado operativo · CONECTA

Rama `codex/cloudflare-standard-junior` en `/workspace/rutasec-active`. La planificación vigente separa el perfeccionamiento de [Premium y Super Premium](docs/NEXT_STAGE_PREMIUM_INTELIGENTE_PILOTO_CUENCA.md) de la [fase posterior de interfaz](docs/NEXT_STAGE_INTERFAZ.md) y del [piloto real](docs/PILOTO_EMPRESARIAL_CUENCA.md). Reutilizar las validaciones existentes y trabajar únicamente sobre brechas comprobadas. Se preservan Standard, Premium, el mockup V2 y los despliegues históricos.

## Premium y Super Premium · VALIDADOS en desarrollo

Premium incluye contexto, informes, alertas y cierre programado. Super Premium permite al titular conectar un agente de IA a la empresa. La migración 0071 registra al agente, su credencial revocable y sus propuestas. El agente recibe herramientas de operación y de finanzas cuando el titular autoriza esa lectura. Las propuestas se deciden con confirmación humana. La migración 0070 conserva la entrega en la bandeja y el mapeo de organización en Entity Core. [Implementación y verificaciones](docs/PREMIUM_INTELLIGENCE.md).

La versión `f055eab` se publicó con esquema 0071. Pasaron 155 pruebas de backend y 11 suites de navegador. Pages confirmó el contexto Premium y la protección de las herramientas de agente. En el entorno aislado se vinculó un agente, se aprobó su propuesta y se revocó su acceso. [CI y publicación](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47709350909). Núcleo remoto depende del Core HTTPS, las credenciales y el puente autenticado. Los trabajos de interfaz y el piloto real conservan su fase posterior.

## Cierre funcional y siete territorios · VALIDADOS en desarrollo

Prioridades 1–4 de la [auditoría del 6 de diciembre](docs/CONECTA_AUDITORIA_INTEGRAL.md). Recepción registra ventas y entradas con QR en el inventario común. Los paquetes se trasladan entre salidas compatibles en una transacción con revisión e historial. El itinerario integra transporte, reservas, paquetes y compras con paginación por cuenta. El boleto ajusta recomendaciones según el estado de viaje y una estancia vigente.

Los siete pilotos son Baños, Manta, Cuenca, Guayaquil, Quito, Puyo y Macas. Cada uno tiene siete fichas relacionadas, transporte de demostración, horarios, equipos, cupos, campañas, experiencias y paquetes. Administración conserva el alta de ciudades, entidades, relaciones, servicios, franjas y anuncios desde la consola. El comercio comparte inventario entre la web y el mostrador. El GAD y la empresa leen cifras de su ámbito. La medición de anuncios distingue impresiones, clics y operaciones atribuidas.

Las migraciones 0067, 0068 y 0069 amplían D1 y proyectan catálogo e inventario a Entity. El cargador de desarrollo solo añade datos demo faltantes con claves estables y se ejecuta en lotes por territorio. Las pruebas dirigidas verificaron conflictos y rollback de paquetes, permisos y QR, competencia por existencias, atribución, paginación y navegación de los siete pilotos a 390 y 1280 px. [Prueba integrada](cloudflare-dev/tests/conecta-closure.test.mjs).

La publicación usa [Cloudflare Pages de desarrollo](https://conecta-rutasec-dev.pages.dev/standard/) y [administración de desarrollo](https://rutasec-admin-dev.drbrownlabs.workers.dev/conecta). La versión `05b3be7` se desplegó con 153 pruebas de backend y 11 suites de navegador. Pages confirmó compras, boletos con sugerencias, itinerario y cancelación en los siete territorios, con reprogramación en Puyo. El incremento `c7890d2` está publicado y comprobado en Pages con health `conecta-seven-pilots-v2`, esquema 0069 y pagos deshabilitados. [CI y publicación](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47703557494).

## Integraciones y aceptación externa

D1 mantiene la autoridad transaccional y los buzones de Entity Core. La publicación y el sincronizador conservan el contrato con Scorpio, PostGIS y Núcleo. Las pruebas temporales confirmaron el grafo de los siete pilotos, el cambio de relaciones de paquete y boleto, la proyección en Scorpio/PostGIS y la consulta de Núcleo. El enlace en Cloudflare requiere un Core HTTPS y credenciales separadas de directorio y operaciones. La verificación real de identidad, los controles privilegiados y el piloto físico se registran por separado. [Contratos y pruebas previas](docs/PROPUESTA_INTEGRACION_ENTITY.md) · [Aceptación](docs/FINAL_ACCEPTANCE.md).
