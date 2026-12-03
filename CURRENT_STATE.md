# Estado operativo — RutasEC

Base03b2c56; instrucciones69c18ad aplicadas. Ficha reemplazable; no cargar historia por rutina.

## Tarea activa08.03 — Días e intervalos
EN PRUEBAS, WIP sobrea8c4b5a. Dependencia08.02 validada;08.01 cerrada. Intervalos1–12 y ancla persistente implementados;0046 aditiva preparada, NO desplegada. Contexto/evidencia únicos docs/RECURRENCE_INTERVALS.md. No repetir auditoría.
Archivos: standard-recurring.mjs(planSchedule/handleRecurring/renewSchedules), standard-pilot.mjs, pilot/trip-wizard.mjs/schedule-templates.mjs/app.mjs/dashboard.mjs/pilot.css, standard/recurring.mjs, migración0046, salud/restauración y pruebas.
Backend: cadencia original, guardSQL, ventanas vacías, cola justa y horizonte monótono ante concurrencia. UI conserva elección de días/intervalos, revisión y publicación explícita.
Evidencia:14/14dirigidasPASS47.631s; suite109 dio108PASS/1FAIL al cruzar medianoche(caso pilot-circuit periodo incorrecto). Corregidas fecha+hora futura del creador y visibilidad/conteo de activos nocturnos; circuito conserva7salidas con periodo completo.9/9bordesPASS60.873s, workspacePASS110.619s. Fechas/mes/año/bisiesto probados en Chromium sin publicar viajes por defecto.
Siguiente inmediato: recoger /tmp/recurrence-intervals-full-suite-final.log(110casos), /tmp/recurrence-intervals-workspace-isolated-clock.log y /tmp/recurrence-intervals-ground-final.log. Workspace finalPASS124.537s, GroundPASS31.869s; capturas390/1280 inspeccionadas/archivadas. Documentar, commit y CI11/deploy/health0046/assets/Pages. No marcar validada ni terminar aquí. Luego08.04/08.05 en orden.

## Último cierre08.01 — VALIDADA(software)
Fuente03b2c56 / Actions47034581288 verify+deploy SUCCESS;102backend+11navegadores, health0045_return_pairs/workspace-schedule-templates-v1/D1/R2true/pagosdisabled; tres assets exactos y Pages intacto.
Contexto/evidencia únicos docs/SCHEDULE_TEMPLATES.md; capturas390/1280, recuperación con503, fuente conservada, cursorUTF-8 y105registros. Sin nueva infraestructura ni migración.
No reimplementar rutas07.02 ni ida/regreso individual0045; evidencias específicas disponibles por dependencia.

## Límites
171tareas/GROUND/historia intactos.09.03-PAG, perfiles en privados sin departure y aceptación física pendientes. No certificar teléfonos/cámaras/GPS/vehículos mediante fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
