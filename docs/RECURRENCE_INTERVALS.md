# 08.03 — Días e intervalos de recurrencia

Estado: VALIDADA(software). Fuente7750886 / Actions47150480945 verify+deploy SUCCESS;110backend+11navegadores; health0046_recurrence_intervals/workspace-recurrence-intervals-v1/D1/R2true/pagosdisabled; seis assets exactos y Pages intacto. Dependencia08.02 validada;08.01 desplegada. No reconstruir programación/plantillas ni reauditar esos cierres.

## Alcance y reutilización
planSchedule conserva días/horarios y añade intervalCount entero1–12. Los días se cuentan desde la primera fecha; las semanas se organizan de lunes a domingo; los meses conservan el día elegido y omiten fechas inexistentes. El ancla original se conserva al renovar. Los registros anteriores mantienen intervalo1 mediante valor predeterminado; ancla nula utiliza start_date.

Se integra el campo «Repetir cada» en el creador actual, el editor de plantillas y el formulario Standard existente. No aparece ni se envía en una salida individual. La plantilla recupera el intervalo y muestra su unidad según frecuencia. La revisión calcula fechas sin escribir; confirmación conserva comandos idempotentes, permisos, resolución de conductor, slots e inventario habituales.

0046 añade interval_count, anchor_date y renewal_attempted_at a standard_recurring_schedules. Un trigger D1 rechaza generaciones fuera de cadencia, incluso con un algoritmo antiguo, sin impedir la reasignación individual autorizada por UPDATE. No elimina ni transforma viajes/reservas. La renovación admite ventanas internas sin ocurrencias, avanza horizonte sin inventar salidas, conserva el máximo horizonte ante concurrencia y atiende intentos pendientes sin dejar que un programa fallido monopolice la cola.

Archivos: standard-recurring.mjs; standard-pilot.mjs; pilot/trip-wizard.mjs, schedule-templates.mjs y pilot.css; standard/recurring.mjs;0046_recurrence_intervals.sql. Salud/restauración se actualizan a0046.

## Fallos de integración encontrados y corregidos
Al repetir después de las23:45 de Ecuador, la creación individual fallaba: la hora propuesta+15min cruzaba medianoche y la fecha seguía siendo hoy. app.mjs ahora obtiene ambas del mismo instante futuro. Chromium comprueba medianoche, mes, año y día bisiesto en una página con reloj controlado, sin publicar viajes ni alterar el reloj del backend.

Un viaje iniciado el día anterior desaparecía de la agenda predeterminada y del contador de vehículos activos. El dashboard conserva viajes en embarque/en curso fuera del intervalo de próximas salidas, aplicando el mismo aislamiento de recursos. Los totales «de hoy» mantienen la fecha civil del viaje; el contador de vehículos en servicio usa actividad actual. La fecha se expone semánticamente como time/datetime, sin cambiar diseño.

La suite109 terminó108PASS/1FAIL: pilot-circuit esperaba siete días, pero calculaba el final desde hoy y el inicio desde+10min(tomorrow), dejando seis cerca de medianoche. La prueba conserva siete publicaciones y todas sus comprobaciones; ahora el periodo completo y la agenda solicitada se derivan de la primera salida. Los contadores diarios se comparan con el día mostrado y se añade comprobación de reserva confirmada/importe persistentes. Las fechas elegidas por los nuevos casos se capturan una vez para evitar que el reloj cambie el propio fixture.

## Evidencia actual
- 14/14 dirigidasPASS47.631s: calendarios, meses inexistentes/bisiestos, validación, ancla persistente, reservas/QR/conductor conservados, ventanas vacías, cola justa, rechazo D1 atómico y renovaciones concurrentes con horizontes distintos sin regresión ni duplicados.
- 9/9 dirigidas de bordePASS60.873s tras las correcciones: viaje nocturno visible con GPS vacío, circuito de siete salidas completo e intervalos. No se generaron posiciones GPS ficticias.
- WorkspacePASS110.619s tras medianoche: todos los casos previos, cuatro relojes de borde, selección/publicación de intervalo2, recuperación desde plantilla y preview del formulario Standard. Cuatro vehículos/GPS/cámara son fixtures, no evidencia física.
- Workspace final con reloj aisladoPASS124.537s; Ground finalPASS31.869s. Capturas390/1280 inspeccionadas y archivadas en docs/evidence/2026-12-03/recurrence-intervals-*.webp. Suite final110/110PASS625.047s. CI/despliegue comprobados: verifyjob144410236814, deployjob144415809188. Restauración remota no ejecutada. No certificar terminación hasta recogerlos, CI11recorridos y despliegue/health/assets.

## Publicación y riesgos
No nueva infraestructura ni servicios de pago. Migración aditiva, valores anteriores preservados. Rollback por Worker compatible; no revertir columnas ni restaurar datos. El guard D1 protege la cadencia ante un generador antiguo, pero un editor anterior no representa intervalos nuevos: mantener API/editor compatibles durante rollback. Pagos reales deshabilitados. Aceptación física y fase08 global siguen pendientes;08.04/08.05 son la dependencia siguiente.

La prueba de relojes de borde utiliza un contexto Chromium independiente; no modifica las sesiones/horas de los demás participantes del circuito. Se conservan todos los flujos y aserciones de autorización, reservas, QR y GPS.
