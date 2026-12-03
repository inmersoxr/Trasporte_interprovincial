# Estado operativo — RutasEC

Basec4908a54989236d93fe88420d0a18999d6f9c3f1; instrucciones69c18ad aplicadas. Ficha reemplazable, sin cargar historia por rutina.

## Tarea activa08.09 — Conflictos y asignaciones pendientes
PENDIENTE; continuar inmediatamente. Dependencia08.08 cerrada. Criterio PLAN: detección de conflictos y asignaciones pendientes con permisos, persistencia y evidencia verificable. Inspección acotada de preflight/errores y avisos de conductor pendiente; reutilizar guards atómicos/validación existentes. No nueva restricción que exija conductor/cuenta para publicar; pendientes informados, conflictos reales bloqueados sin publicación parcial.
Fuentes: standard-schedule-drivers.mjs, standard-program-groups.mjs, standard-recurring.mjs/standard-pilot.mjs y pilot/publication-review.mjs/program-units.mjs/schedule-templates.mjs/app.mjs. Pruebas pertinentes program-groups/recurring-driver/schedule-driver-recovery/recurring-returns/driver-periods/workspace. No auditar otros módulos ni reconstruir detección que ya funciona.
Siguiente: comprobar diferencia real en identificación de recurso/fecha conflictiva y asignaciones pendientes; diseñar feedback claro conservando formularios. Si hay cambios, pruebas dirigidas/UI/capturas, suites normales/CI/deploy/health/assets/Pages; evidencia única nueva por módulo y commit. Luego08.10.

## Último cierre08.08 — VALIDADA(software)
Fuente c4908a54989236d93fe88420d0a18999d6f9c3f1 / Actions47173746427 verify+deploySUCCESS;121backend+11navegadores. Local121/121PASS658.338s; CI121/121PASS163.733s. Health0048/workspace-generation-preview-v1/D1/R2true/paymentsdisabled; siete assets exactos y Pages intacto. Evidencia única docs/GENERATION_PREVIEW.md.
9dirigidasPASS45.227s; workspace final124.777s/GROUND32.094s. Revisión de fechas16con nombres por día en3APIs, permisos/no escrituras; UI abre fechas omitidas, unidades y regresos, conserva al editar y no duplica filas. Capturas360/390/1280 revisadas; snapshot2026-12-03-08.08.07 previo SCHEDULE_DRIVER_RECOVERY;08.06 RECURRING_RETURNS;08.04/05 PROGRAM_GROUPS, sin releer historia.

## Límites
171tareas/GROUND/historia intactos.09.03-PAG, privados sin departure y aceptación física pendientes.08.14: mapping commandCapability de recurring_stop ante revocación concurrente.08.13: duplicación conjunta de grupos/parejas. No certificar teléfonos/cámaras/GPS/cuatro vehículos con fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
