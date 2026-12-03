# 08.13 — Copia de programaciones completas

Estado: VALIDADA(software). Fuente4b020d64ad1431c20cb50d25a18ebc2999fa7353, Actions47229976715 verify y deploy SUCCESS.

Reutiliza GET/POST `/api/program-groups` y `/api/recurring-schedules`, sin nuevas tablas ni infraestructura. El GET deriva una configuración sin fechas, IDs de salidas, clave de solicitud ni renovación automática. Conserva recursos, horarios, políticas de conductor, tarifas, puntos, paradas e intervalos; recupera regresos desde sus relaciones existentes. Configuraciones incompatibles muestran un aviso sin impedir consultar el histórico.

El listado optativo `grouped=1` muestra cada grupo una vez antes de paginar, busca entre todos sus miembros y vincula el cursor a empresa, búsqueda y modo. El listado heredado permanece compatible. El editor exige fechas nuevas y utiliza recursos plegables y la publicación atómica existente. No copia vehículos ni modifica reservas originales.

## Evidencia disponible

- Nueve regresiones de plantillas, grupos y regresos: PASS64.144s.
- Dos casos nuevos `tests/group-schedule-templates.test.mjs`: PASS17.161s. Copia nocturna, tarifas, paradas, metadatos, políticas, búsqueda, cursor, aislamiento, fechas obligatorias, revisión sin escrituras, publicación concurrente idempotente y originales/boletos intactos. Segundo caso conserva varios horarios y selección automática.
- Navegador operator-workspace antes del caso nuevo: PASS109.717s.
- GROUND: PASS32.872s. Alpha entre sesiones: PASS68.761s; correo PASS24.043s; plataforma PASS14.633s.
- Primer intento ampliado detectó una aserción antes de finalizar la carga asíncrona del listado; se corrigió esperando el elemento real, sin retirar ni relajar la aserción. Repetición PASS149.644s: cuatro unidades/56salidas, fechas nuevas, revisión sin escrituras, volver a editar, publicación y miembros originales intactos.
- Capturas360/390/1280 generadas y revisadas: campos agrupados, scroll interno y acción primaria visible, sin desbordamiento horizontal. Once navegadores locales PASS; backend completo PASS124/124, ver duración abajo.

## Cierre

Interacción ampliada e inspección visual PASS. Once navegadores locales PASS (Alpha, correo, plataforma, GPS emulado, identidad, gestión, piloto, presentación, workspace ampliado, GROUND y equipo). Fuente4b020d64ad1431c20cb50d25a18ebc2999fa7353 publicada. CI y despliegue comprobados; health y ocho assets exactos verificados. No certificar dispositivos/GPS físicos. Esquema0048; pagos reales deshabilitados. Rollback mediante versión anterior de aplicación, sin restaurar ni eliminar datos.


Capturas verificadas: [editor móvil](evidence/08.13/group-template-fields-390.png), [revisión escritorio](evidence/08.13/group-template-review-1280.png). Otros tamaños360/390/1280 comprobados por interacción y capturas locales.


Suite backend local completa: **124/124PASS**, cero fallos/omitidas, 761.308s (`node --test tests/*.test.mjs ../sync-service/tests/*.test.mjs`, después del build, /tmp/group-templates-full.log). Once scripts de navegador locales aprobados; ninguna suite reducida. CI47229976715 en navegadores tras superar backend.


08.13 VALIDADA(software): fuente4b020d64ad1431c20cb50d25a18ebc2999fa7353 / Actions47229976715 verify144694180187 y deploy144698392294 SUCCESS;124backend+11navegadores. Local124/124PASS761.308s; CI124/124PASS182.550s.0048/workspace-group-templates-v1/D1/R2true/paymentsdisabled/ocho assets exactos/Pages intacto. Evidencia única docs/GROUP_SCHEDULE_TEMPLATES.md.

Health público comprobado: `schema=0048_recurring_returns`, `revision=workspace-group-templates-v1`, D1/R2 true, payments disabled. Ocho assets byte a byte; hash Pages6501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17 intacto. Restore-check omitido: no restauración ejecutada. Sin migración, coste de infraestructura adicional ni modificación de reservas/pagos/GPS. No validación física de vehículos/teléfonos.

URL: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/
Siguiente08.14.
