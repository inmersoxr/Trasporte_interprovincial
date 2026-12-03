# Estado operativo — RutasEC

Base2790a10958c03ff90db5927cc52363c649b51e17; instrucciones69c18ad aplicadas. Ficha reemplazable, sin cargar historia por rutina.

## Tarea activa08.06 — Ida y retorno recurrentes
EN PRUEBAS; commit fuente listo para publicar y lanzar CI. Dependencia08.05 cerrada. Evidencia única docs/RECURRING_RETURNS.md.
Backend: cada regreso deriva de una ida real; conserva meses escasos, intervalos semanales y medianoche. Grupo acepta body.returnTrip común (precio/duración/puntos/paradas) y resources[].returnTrip {time,offsetDays,driverId?}. Una hora de ida por unidad si hay regreso.0048aditiva relaciona schedules y reutiliza0045pares/0047members. Marcador SQL insertado y retirado en mismo batch impide renovación parcial de Workers anteriores; regreso requiere ida correspondiente. Guard0046 intacto para programas ordinarios, excepción solo para vueltas derivadas. Cron renueva ambos atómicamente, MAXhorizontes y sin duplicación ni mitades. Back autoRenew=0. Sin datos borrados.
UI: checkbox de regreso reutilizado; fecha absoluta solo once, selector relativo0–7días en recurrencia. Horarios por unidad sugeridos con igual intervalo, editables. Grupo también para una unidad sin activar modo múltiple. Revisión muestra trayecto/recorrido/tarifa/conductor y cuenta unidades distintas; confirmar visible con scroll interno.
Fuentes: standard-schedule-return-plan/operations/renewal.mjs; standard-program-groups/recurring/schedule-operations.mjs; pilot/return-trip/program-units/app.mjs.0048_recurring_returns.sql. Worker/health y mock ya0048/workspace-recurring-returns-v1 para preparar entrega.

## Pruebas y siguiente paso
Puros2/2PASS104.818ms; esquema/grupos/intervalos/planes12/12PASS48.804s; APIgrupos4/4PASS31.326s; renovación/recurrencia/conductor16/16PASS67.296s; calendarios/fallo6/6PASS27.797s; nueva compra por ambos tramos4/4PASS39.835s (asiento1independiente, importes15/18USD y QR distintos). Regreso inventado y renovación vieja rechazados, fallo tardío revierte ambos/horizontes/markers.
Workspace ampliado4unidades/56salidasPASS90.697s, capturas360/390/1280 revisadas. Expectativa histórica que ocultaba regreso diario se sustituyó por visible+selector relativo/fecha deshabilitada debido a08.06, conservando recorrido/aserciones. Caso adicional de una unidad sin modo múltiple y recorrido finalPASS107.257s: /tmp/recurring-returns-workspace-final.log. GROUND PASS28.199s.
Suite completa actual en ejecución /tmp/recurring-returns-full-suite.log sesión68317 (esperados119tests); no CI ni deploy08.06 todavía. Script público /tmp/check-recurring-returns-public.py. Siguiente: resolver resultados, preservar capturas y actualizar evidencia; commit, CI119backend/11navegadores y deploy efectivo/health/assets/Pages. Cerrar solo con pruebas; luego08.07 sin aprobación ordinaria. No reconstruir módulos ni avanzar08.07 aún.

## Último cierre y límites
08.04/08.05:dd355be / Actions47159133881 verify+deploySUCCESS;113backend+11navegadores;0047/D1/R2/pagosdisabled/assets exactos/Pages intacto. Docs PROGRAM_GROUPS y snapshot2026-12-03-05; cierre2790a10.
171tareas/GROUND/historia intactos.09.03-PAG, privados sin departure y aceptación física pendientes. No certificar teléfonos/cámaras/GPS/cuatro vehículos con fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
