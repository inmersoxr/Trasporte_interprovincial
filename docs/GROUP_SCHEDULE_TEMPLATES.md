# 08.13 — Copia de programaciones completas

Estado: EN PRUEBAS. Sin publicar ni validar todavía.

Reutiliza GET/POST `/api/program-groups` y `/api/recurring-schedules`, sin nuevas tablas ni infraestructura. El GET deriva una configuración sin fechas, IDs de salidas, clave de solicitud ni renovación automática. Conserva recursos, horarios, políticas de conductor, tarifas, puntos, paradas e intervalos; recupera regresos desde sus relaciones existentes. Configuraciones incompatibles muestran un aviso sin impedir consultar el histórico.

El listado optativo `grouped=1` muestra cada grupo una vez antes de paginar, busca entre todos sus miembros y vincula el cursor a empresa, búsqueda y modo. El listado heredado permanece compatible. El editor exige fechas nuevas y utiliza recursos plegables y la publicación atómica existente. No copia vehículos ni modifica reservas originales.

## Evidencia disponible

- Nueve regresiones de plantillas, grupos y regresos: PASS64.144s.
- Dos casos nuevos `tests/group-schedule-templates.test.mjs`: PASS17.161s. Copia nocturna, tarifas, paradas, metadatos, políticas, búsqueda, cursor, aislamiento, fechas obligatorias, revisión sin escrituras, publicación concurrente idempotente y originales/boletos intactos. Segundo caso conserva varios horarios y selección automática.
- Navegador operator-workspace antes del caso nuevo: PASS109.717s.
- GROUND: PASS32.872s. Alpha entre sesiones: PASS68.761s; correo PASS24.043s; plataforma PASS14.633s.
- Primer intento ampliado detectó una aserción antes de finalizar la carga asíncrona del listado; se corrigió esperando el elemento real, sin retirar ni relajar la aserción. Repetición PASS149.644s: cuatro unidades/56salidas, fechas nuevas, revisión sin escrituras, volver a editar, publicación y miembros originales intactos.
- Capturas360/390/1280 generadas y revisadas: campos agrupados, scroll interno y acción primaria visible, sin desbordamiento horizontal. Suite completa y últimos navegadores pendientes.

## Pendiente de cierre

Interacción ampliada e inspección visual PASS. Once navegadores locales PASS (Alpha, correo, plataforma, GPS emulado, identidad, gestión, piloto, presentación, workspace ampliado, GROUND y equipo). Pendientes: suite backend completa, commit, CI, despliegue efectivo, health, assets y Pages. No certificar dispositivos/GPS físicos. Esquema0048; pagos reales deshabilitados. Rollback mediante versión anterior de aplicación, sin restaurar ni eliminar datos.


Capturas verificadas: [editor móvil](evidence/08.13/group-template-fields-390.png), [revisión escritorio](evidence/08.13/group-template-review-1280.png). Otros tamaños360/390/1280 comprobados por interacción y capturas locales.
