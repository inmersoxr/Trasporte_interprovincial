# Estado operativo — RutasEC

Base03b2c56; instrucciones69c18ad aplicadas. Ficha reemplazable; no cargar historia por rutina.

## Tarea activa08.03 — Días e intervalos
AUDITADA; falta implementar intervalos. Dependencia08.02 diaria/semanal/mensual ya validada;08.01 cerrada. Criterio PLAN08.03: recorrido con permisos, persistencia, UX y evidencia, conservar lo existente.
Diferencia concreta: selección de días funciona, pero planSchedule y formularios no soportan repetir cada N días/semanas/meses; la renovación debe conservar la cadencia original. No reconstruir recurrencia/plantillas.
Reutilizar standard-recurring.mjs(planSchedule/handleRecurring/renewSchedules), pilot/trip-wizard.mjs, pilot/schedule-templates.mjs, standard/recurring.mjs y publicación pilot. Diseño: intervalCount entero1–12, ancla persistente para renovar sin desplazar cadencia; valor1 para registros anteriores. Migración aditiva siguiente0046, sin borrar/alterar reservas. Conservar límites y elección explícita/revisión sin escrituras. Considerar ventanas de renovación sin salidas: avanzar horizonte sin inventar viajes ni bloquear otras programaciones.
Siguiente: implementar solo este alcance, pruebas de calendario/renovación/persistencia/concurrencia, UI y suite completa/11CI, deploy/health/assets.08.04–08.06 y demás tareas permanecen pendientes según PLAN/PROGRESS.

## Último cierre08.01 — VALIDADA(software)
Fuente03b2c56 / Actions47034581288 verify+deploy SUCCESS;102backend+11navegadores, health0045_return_pairs/workspace-schedule-templates-v1/D1/R2true/pagosdisabled; tres assets exactos y Pages intacto.
Contexto/evidencia únicos docs/SCHEDULE_TEMPLATES.md; capturas390/1280, recuperación con503, fuente conservada, cursorUTF-8 y105registros. Sin nueva infraestructura ni migración.
No reimplementar rutas07.02 ni ida/regreso individual0045; evidencias específicas disponibles por dependencia.

## Límites
171tareas/GROUND/historia intactos.09.03-PAG, perfiles en privados sin departure y aceptación física pendientes. No certificar teléfonos/cámaras/GPS/vehículos mediante fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
