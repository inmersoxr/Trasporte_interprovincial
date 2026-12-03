# Estado operativo — RutasEC

Base sincronizada:4c1bc5f (incorpora instrucciones69c18ad). Ficha reemplazable; no cargar historia por rutina.

## Tarea activa08.01 — Plantillas reutilizables
EN PRUEBAS. Dependencia Fase07 software; cierres previos conservados. Diferencia concreta ya identificada: standard_recurring_schedules conserva configuración/horarios/conductor, pero la interfaz actual no permite recuperarla como plantilla en su propia sección de Operación. No repetir auditoría.
Reutilizar handleRecurring/planSchedule y tablas existentes. Implementar sección contextual Programación con reutilización explícita, elección de nuevo periodo, horarios/semana/mes/conductor, revisión sin escrituras y publicación idempotente. Paginar/buscar la lista existente sin romper clientes. Sin nueva base ni migración.
Archivos: standard-recurring.mjs, pilot/schedule-templates.mjs(nuevo), pilot/app.mjs, pilot/pilot.css. Pruebas nuevas dirigidas y extensión workspace conservando todo lo anterior; suite completa y11recorridos CI, despliegue/health/assets después. Evidencia específica única: docs/SCHEDULE_TEMPLATES.md. Dirigidas9/9PASS42.106s; Unicode de cursor corregido y CSS restaurada tras fallo de viewport. Workspace finalPASS110.800s y GroundPASS30.387s; capturas390/1280 inspeccionadas, CTA visible y formulario interno desplazable. Suite102 en ejecución; faltan CI11ydeploy/health/assets. No cerrar sin esos resultados.

## Último cierre07.02 — VALIDADA(software)
Fuente4c1bc5f; Actions47025470821 verify+deploy SUCCESS,100backend+11navegadores; health0045_return_pairs/workspace-reusable-routes-v1/D1/R2true/pagosdisabled; cuatro assets públicos exactos y Pages intacto.
Contexto/evidencia únicos: docs/REUSABLE_ROUTES.md. Selector contextual con búsqueda/terminales/paradas, reutilización estricta del offer_id y nueva configuración al editar; aislamiento, paginación, concurrencia y reintento comprobados. Sin migraciones ni infraestructura nueva. Capturas390/1280 revisadas; ningún test anterior retirado o debilitado.
Ida/regreso individual0045 sigue validada; no reimplementar ni reauditar salvo regresión demostrable. Fuente ad70600 / cierre04902e2.

## Límites
171tareas, GROUND e historia conservados. Pendientes09.03-PAG, perfiles de conductor en privados sin departure y aceptación física con teléfonos/cámaras/GPS/vehículos. No inventar pruebas físicas. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
