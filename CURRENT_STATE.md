# Estado operativo — RutasEC

Base2072257c5c49c5ab622dca373ab58d678e51fbc3; instrucciones69c18ad aplicadas. Ficha reemplazable; no cargar historia por rutina.

## Tarea activa08.13 — Duplicar programación
PENDIENTE; seguir inmediatamente. Dependencia08.12 cerrada. Criterio PLAN: duplicar programación con permisos, persistencia y evidencia verificable. Copia individual ya existe08.01; comprobar/reutilizar. Diferencia probable: lista actual muestra cada schedule hijo; falta recuperar/copiar grupo completo de varias unidades/ida-regreso sin alterar original ni reservas. No duplicar entidades de flota ni sistemas de programación.
Fuentes acotadas: standard-recurring.mjs(listado/paginación), standard-program-groups.mjs(GET/:id y POSTatómico), pilot/schedule-templates.mjs(editor), program-units/publication-review.mjs, tests schedule-templates/program-groups/recurring-returns/workspace. Comprobar forma de config recuperable por grupo, compatibilidad de listado legacy, permisos, cursor/búsqueda, fechas nuevas explícitas, revisión sin escrituras y confirmación única/idempotente. Reusar endpoints existentes antes de añadir API/esquema. Copia debe conservar horarios por unidad, políticas de conductor, ambos trayectos/precios/terminales/paradas/intervalo, sin modificar original.
Siguiente: criterio y diferencia real, diseñar UX progresiva en Programación existente, implementar/pruebas dirigidas/UI/capturas y suites normales/CI/deploy/health/assets/Pages. No avanzar08.14 antes del cierre.

## Último cierre08.12 — VALIDADA(software)
08.12 VALIDADA(software): fuente2072257c5c49c5ab622dca373ab58d678e51fbc3 / Actions47223606703 verify+deploySUCCESS;122backend+11navegadores. Local122/122PASS624.827s; CI122/122PASS130.187s.0048/workspace-scheduling-diagnostics-v1/D1/R2true/paymentsdisabled/siete assets exactos/Pages intacto. Evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md, sección08.12.
7dirigidasPASS47.762s;3casos finalesPASS24.938s. Cambio solo de prueba: fallo en commit tras todos los inserts, adaptador D1 real captura forced_late_failure, respuesta503genérica, rollback sin grupos/members/comandos/auditoría/rutas/salidas/slots/schedules. UI/producto/esquema sin cambios. Snapshot2026-12-03-12.08.10/11 validados en el mismo documento con evidencia existente;08.09 SCHEDULING_DIAGNOSTICS, sin releer historia.

## Límites
171tareas/GROUND/historia intactos.09.03-PAG, privados sin departure y aceptación física pendientes.08.14: mapping commandCapability de recurring_stop ante revocación concurrente. No certificar pérdida física de red/teléfonos/cámaras/GPS/cuatro vehículos con fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
