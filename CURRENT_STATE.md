# Estado operativo — RutasEC

Base160a4258f5b763594c0655b9d67c31e3cf87ada9; instrucciones69c18ad aplicadas. Ficha reemplazable, sin cargar historia por rutina.

## Tarea activa08.07 — Recuperar conductores
EN PRUEBAS. Inspección acotada: recuperación ya implementada mediante standard-schedule-drivers y snapshots/ventanas; no diferencia funcional comprobada ni código de producto nuevo. Prueba nueva tests/schedule-driver-recovery.test.mjs cubre relevo nocturno por fecha en regreso recurrente, renovación, agendas aisladas y prioridad explícita/sin asignar frente a temporal/habitual; y regresiones dirigidas5/5PASS41.826s (/tmp/driver-recovery-directed.log). Evidencia única docs/SCHEDULE_DRIVER_RECOVERY.md. Suite completa/CI siguientes. Dependencia08.06 cerrada. Criterio PLAN: recuperación automática con permisos, persistencia y evidencia verificable. Inspección acotada solo de asignaciones/cron/preview; no reconstruir lo existente. Reutilizar override explícito > periodo temporal > habitual, resolución por fecha y snapshots persistentes, con conductor opcional y permisos de empresa. Comprobar especialmente ida y regreso nocturno con cambio temporal entre fechas y renovación de ambos, licencia válida en cada fecha, revisión sin escrituras y conductor habitual intacto.
Fuentes pertinentes: standard-schedule-drivers.mjs, standard-recurring.mjs, standard-schedule-return-renewal.mjs, standard-program-groups.mjs, pilot/program-units.mjs y pruebas recurring-driver/driver-periods/roundtrip/recurring-returns. Localizar nombres exactos con rg. Si ya funciona, validar y documentar sin rehacer. Corregir solo diferencias comprobadas. No avanzar08.08 hasta verificar08.07.
Siguiente: criterio/dependencias directas, prueba específica de recuperación por fecha en regreso recurrente y cron, contexto UI si hay diferencia, regresiones necesarias y evidencia/commit. Mantener todos los comandos/suites/CI.

## Último cierre08.06 — VALIDADA(software)
Fuente0a398034210820cc1508bbb34e81cccf6edfa6b8 / Actions47166330185 verify+deploySUCCESS;119backend+11navegadores. Health0048_recurring_returns/workspace-recurring-returns-v1/D1/R2true/paymentsdisabled; seis assets exactos y Pages intacto. Evidencia única docs/RECURRING_RETURNS.md.
Local119/119PASS608.465s; workspace final107.257s/GROUND28.199s. Backend específico: mensual/semanas/medianoche,56salidas/28pares, compra de asiento1por ambos tramos con importes15/18USD y QR diferentes, reintentos, renovación concurrente sin acortar horizontes, guard contra Worker viejo y fallo tardío sin mitades. Capturas360/390/1280 revisadas; snapshot2026-12-03-06.08.04/08.05 previos en docs/PROGRAM_GROUPS.md, sin releer por rutina.

## Límites
171tareas/GROUND/historia intactos.09.03-PAG, privados sin departure y aceptación física pendientes. No certificar teléfonos/cámaras/GPS/cuatro vehículos con fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
