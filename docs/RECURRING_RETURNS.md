# 08.06 — Ida y regreso recurrentes

Estado: EN PRUEBAS; CI y publicación pendientes. Base de restauración2790a10958c03ff90db5927cc52363c649b51e17. No cierre de fase08 ni certificación de aceptación física.

## Solución y reutilización

Cada regreso deriva de una ocurrencia real de ida. No se expande un segundo calendario independiente: así se conservan meses sin día31, días semanales desplazados a otra semana e intervalos al cruzar medianoche. Una hora de ida por unidad cuando se incluye regreso; el periodo/recurrencia son comunes y cada unidad elige hora/día relativo de vuelta0–7. El regreso termina antes de la siguiente ida de esa programación. Tarifa, duración, puntos y paradas del regreso son independientes.

Se reutilizan programaciones, grupos0047 y pares ordinarios de departures0045. Cada trayecto mantiene su propia ruta, salida, disponibilidad, precio, boleto/QR y estado. La capacidad y los asientos se recuperan de la misma ficha de vehículo. No se modifican pagos, reservas, manifiestos, GPS, navegación ni infraestructura.

-`standard-schedule-return-plan.mjs`: fechas derivadas, validación de ciclo y planes vacíos internos.
-`standard-program-groups.mjs`: `/api/program-groups[/preview]` acepta `returnTrip` común (precio/duración/puntos/paradas) y `resources[].returnTrip` (time/offsetDays/driverId opcional). Revisión sin escrituras. Publicación atómica con las mismas capacidades/idempotencia; una empresa y vehículo por pareja. Members usan la misma posición con leg outbound/return.
-`standard-schedule-return-operations.mjs`: definición de pareja, marcador transitorio y enlaces a pares de departures existentes.
-`standard-schedule-return-renewal.mjs`/`standard-recurring.mjs`: solo la ida tiene autoRenew; cron renueva ambos trayectos en un batch. No acorta horizontes y omite ocurrencias existentes. La ida concurrente usa INSERT OR IGNORE y el regreso exige que exista el ID de ida generado por ese mismo batch. El regreso usa INSERT ordinario: si ya existe uno incompatible debe fallar todo, en lugar de dejar una ida sin regreso.
-`0048_recurring_returns.sql`: relación de schedules y marcador de batch; guards de alcance, inmutabilidad y correspondencia de fechas. Sustituye únicamente el trigger0046 por su definición conservada más una excepción para regresos vinculados; su fecha se valida contra la ida real. Datos/tablas/constraints previos conservados. El marcador se inserta y elimina dentro de la misma transacción, nunca queda publicado. Una versión anterior de Worker que intente renovar solo ida falla sin generar mitades. Al revertir aplicación, los grupos nuevos pueden pausar renovación hasta volver a una versión compatible; no borrar0048 ni restaurar D1.
-`pilot/return-trip.mjs`: checkbox reutilizado en recurrencia; selector de día relativo sustituye fecha absoluta solo en ese modo. `program-units.mjs`: sugiere el regreso de cada unidad con el mismo intervalo y permite ajustar hora/día. `app.mjs`: incluso una unidad con regreso recurrente usa la publicación atómica de grupo. Revisión muestra vehículo, trayecto, recorrido, tarifa y conductor por tramo; cuenta unidades distintas.

## Evidencias en curso

-Planes puros2/2PASS104.818ms con runner habilitado; runner sin acceso adicional reportó solo archivo, por eso se comprobó además ejecución directa y runner con acceso de red como en las demás suites.
-Regresión de esquema/intervalos/grupos/planes12/12PASS48.804s.
-Grupos existentes + nueva API4/4PASS31.326s: cuatro unidades,56departures y28pares; revisión sin escrituras, persistencia, reintentos y marcador vacío. Worker antiguo rechazado por SQL.
-Regresión de renovación/intervalos/recurrencia/conductor16/16PASS67.296s, incluido horizonte concurrente más nuevo que no puede acortarse por un batch antiguo (5idas+5regresos).
-Calendarios y fallos6/6PASS27.797s: meses escasos y semanas con intervalo en D1, rechazo de regreso inventado incluso con marcador, rollback tardío de ambos tramos/horizontes/markers.
-UI inicial falló por la expectativa histórica de ocultar regreso en modo diario. Se actualizó por el requisito08.06 para exigir checkbox y selector relativo visibles y fecha absoluta deshabilitada; no se eliminaron suites, interacciones ni aserciones de compatibilidad. Workspace ampliado con nueva revisión/publicación4unidades/56salidas y caso de una unidad sin activar modo múltiple: PASS107.257s. Capturas360/390/1280 revisadas, sin desbordamiento y confirmación visible; preservadas en docs/evidence/2026-12-03/recurring-returns-review-*.png.
-Suite completa,11recorridos CI, despliegue0048 y comprobación pública aún pendientes. Worker/health y mock preparados0048/workspace-recurring-returns-v1. GROUND navegadorPASS28.199s. Compra por ambos tramos y consulta persistente verificadas: mismo asiento1, importes15/18USD y QR distintos;4casos APIúltimosPASS39.835s. Capturas e interacción verificadas; aceptación física pendiente.
