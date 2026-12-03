# Estado operativo — RutasEC

Base sincronizada:4c1bc5f (incorpora instrucciones69c18ad). Ficha reemplazable; no cargar historia por rutina.

## Siguiente tarea08.01 — Plantillas reutilizables
PENDIENTE de validación específica. Dependencia: Fase07 software;07.02 y07.07/07.08 ya cerradas. Criterio PLAN08.01: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente.
Reutilizar standard_recurring_schedules, standard-recurring.mjs (planSchedule/handleRecurring/renewSchedules), standard/recurring.mjs y el creador pilot/trip-wizard.mjs. Antes de programar, determinar únicamente la diferencia entre programación persistida ya operativa y plantilla reutilizable en el flujo actual. No reconstruir recurrencia ni repetir auditoría general. Consultar solo la evidencia específica de programación si la dependencia lo requiere.
Próximo paso: verificar recuperación/reutilización de configuración y UX, implementar solo la diferencia y mantener todas las pruebas/11recorridos CI.08.02 ya figura validada;08.03 intervalos y08.04–08.06 conservan pendientes según PLAN/PROGRESS. No saltar dependencias ni cerrar fases globales por incrementos parciales.

## Último cierre07.02 — VALIDADA(software)
Fuente4c1bc5f; Actions47025470821 verify+deploy SUCCESS,100backend+11navegadores; health0045_return_pairs/workspace-reusable-routes-v1/D1/R2true/pagosdisabled; cuatro assets públicos exactos y Pages intacto.
Contexto/evidencia únicos: docs/REUSABLE_ROUTES.md. Selector contextual con búsqueda/terminales/paradas, reutilización estricta del offer_id y nueva configuración al editar; aislamiento, paginación, concurrencia y reintento comprobados. Sin migraciones ni infraestructura nueva. Capturas390/1280 revisadas; ningún test anterior retirado o debilitado.
Ida/regreso individual0045 sigue validada; no reimplementar ni reauditar salvo regresión demostrable. Fuente ad70600 / cierre04902e2.

## Límites
171tareas, GROUND e historia conservados. Pendientes09.03-PAG, perfiles de conductor en privados sin departure y aceptación física con teléfonos/cámaras/GPS/vehículos. No inventar pruebas físicas. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
