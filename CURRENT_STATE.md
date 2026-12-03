# Estado operativo — RutasEC

Base57bbbe1ae45e1abfa5ac60dae7a23a2dbd452b60; instrucciones69c18ad aplicadas. Ficha reemplazable; no cargar historia por rutina.

## Tarea activa08.11 — Viajes individuales desde plantilla
PENDIENTE; seguir inmediatamente. Dependencia08.10 validada por evidencia ya ejecutada de versión actual; cierre solo documental, sin cambios de producto/esquema/UI/CI. Criterio PLAN: generación de viajes individuales con permisos, persistencia y evidencia verificable. Comprobar entidades departures/slots/asientos/QR y relación con programación, sin contadores o tarjetas locales que sustituyan viajes reales. Reutilizar lo existente; no reconstruir ni repetir pruebas cerradas sin diferencia real.
Fuentes acotadas: standard-schedule-operations.mjs, standard-recurring.mjs, standard-program-groups.mjs, standard-schedule-return-operations/renewal.mjs; tablas departures y relaciones necesarias. Pruebas recurring/program-groups/recurring-returns/schedule-templates y recorridos Alpha/workspace/GROUND recién aprobados. Validar evidencia concreta por ID/fecha/vehículo/asiento y confirmar lectura de catálogo/compra/QR ordinarios. Después08.12, sin cerrar toda fase08.

## Último cierre08.10 — VALIDADA(software)
Evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md: command() +PKuser/request/fingerprint; índice único schedule/date y slots, reintentos simultáneos, distinto contenido, otra clave/mismo horario,100unidades/700salidas y renovación concurrente de ambos tramos sin duplicados. Actualidad de evidencia: faecc73 / Actions47219873356 verify+deploySUCCESS;122backend+11navegadores. Local122PASS664.677s, CI122PASS169.706s.0048/workspace-scheduling-diagnostics-v1/D1/R2true/pagosdisabled/siete assets exactos/Pages intacto. Sin nuevo despliegue requerido para documentación. Snapshot2026-12-03-10.08.09 SCHEDULING_DIAGNOSTICS,08.08 GENERATION_PREVIEW, sin releer historia.

## Límites
171tareas/GROUND/historia intactos.09.03-PAG, privados sin departure y aceptación física pendientes.08.14: mapping commandCapability de recurring_stop ante revocación concurrente.08.13: duplicación conjunta de grupos/parejas. No certificar pérdida física de red/teléfonos/cámaras/GPS/cuatro vehículos con fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
