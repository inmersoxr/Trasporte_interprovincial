# Estado operativo · CONECTA

Rama `codex/cloudflare-standard-junior`, checkout `/workspace/rutasec-active`. Se conserva transporte Standard/Premium, el despliegue histórico de GitHub Pages y las ramas main y mockup-v2.

## Catálogo piloto y cambio de fecha · VALIDADOS y desplegados

Versión `e514978`. [Cloudflare Pages de CONECTA](https://conecta-rutasec-dev.pages.dev/standard/) y [Actions 47680272053](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47680272053). Pasaron la regresión, las suites de navegador, el despliegue del Worker existente y la publicación del proyecto CONECTA de Pages. Health `conecta-pilots-v1`, D1/R2 operativos, esquema 0065 y pagos deshabilitados.

Baños y Manta tienen catorce fichas ficticias operativas en total y dos campañas. Las fichas enlazan hoteles, restaurantes, agencias, atractivos, comercios, transporte y GAD. Hay vehículos, conductores, horarios, precios, menús, guías y habitaciones. Las dos fotografías generadas de los hoteles responden 200. La cabecera publica enlaces a ambos destinos. Un catálogo nacional de etapas complementa los dos pilotos reservables. El cargador se activa explícitamente en desarrollo y no modifica registros de otros operadores.

La reserva individual mantiene su identificador, duración, total y cupón al cambiar de fecha. Si se agota la nueva franja, conserva la reserva y el cupo anteriores. Se comprobó la carrera de disponibilidad y el reintento en D1 aislada. En Pages, una cuenta de piloto ficticia reservó, cambió la fecha, volvió a leer el mismo ID y anuló la prueba. Chromium a 390 px verificó la cabecera, ficha, foto y cambio de fecha.

Una sesión en Pages compró y canceló un paquete de cinco componentes en cada piloto y verificó el destino del boleto. Los productos propios de CONECTA se publican desde la cuenta de una agencia. Se conservan roles de servicio, mostrador, comandas, guías, pase turístico, moderación y gestión territorial. [Funcionalidad y evidencia](docs/CONECTA_ECUADOR.md) · [Matriz V2](docs/CONECTA_PARIDAD_V2.md).

## Entity Core · VALIDADO localmente

Core temporal confirmó las siete fichas vinculadas por piloto y el buzón operativo completo. Los recorridos anteriores validaron también Scorpio 6.0.2, PostgreSQL/PostGIS y la lectura de disponibilidad de Núcleo. Pages sirve la interfaz y delega el tráfico a rutasec-api-dev mediante una conexión de servicio. El Core remoto requiere un origen HTTPS independiente y credenciales de directorio y operaciones. [Contratos y pruebas](docs/PROPUESTA_INTEGRACION_ENTITY.md).

## Transporte y aceptación externa

Se conserva el endurecimiento de transportes de `d25fc4d` y la aprobación de sus regresiones. El piloto físico de vehículos, cámara y personal, la verificación de titulares y la integración de servicios externos se registran en los criterios separados. [Auditoría](docs/TRANSPORT_SECURITY_AUDIT.md) · [Aceptación](docs/FINAL_ACCEPTANCE.md).

## Auditoría integral, publicidad y boleto · VALIDADOS y desplegados

Commit `6085fa3`, health `conecta-promotions-v1` y esquema 0066. Pasaron backend, navegador y publicación en Pages y administración. Desde Pages se compró y volvió a abrir un boleto por territorio, con cuatro recomendaciones correctas en ambos casos. La consola central contiene Publicidad de la portada. El formulario y sus permisos se validaron con cuentas aisladas. No se publicó un anuncio comercial en nombre del dueño. La auditoría traza acuerdos, 12 fases V2, 171 tareas y Ground. [Dictamen y evidencias](docs/CONECTA_AUDITORIA_INTEGRAL.md) · [Ejecución de CI](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47683249079).
