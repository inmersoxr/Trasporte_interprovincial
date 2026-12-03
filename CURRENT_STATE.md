# Estado operativo — RutasEC

Base7750886; instrucciones69c18ad aplicadas. Ficha reemplazable; no cargar historia por rutina.

## Tarea activa08.04 / 08.05 — Varias unidades y horario por unidad
EN PRUEBAS; API y UI conectadas.3/3pruebas nuevasPASS21.574s; workspace ampliado finalPASS117.580s y GROUND PASS29.342s. Capturas390/1280 revisadas, confirmación visible y scroll interno. Suite completa en ejecución; siguiente commit y CI/publicación verificados antes de cerrar. Dependencia08.03 cerrada. IDs inseparables: seleccionar varias unidades exige definir sus horarios para revisar conflictos y publicar el conjunto sin resultados parciales. Criterios PLAN originales conservados.
Diferencia comprobada mediante búsqueda acotada: standard_recurring_schedules/publicación/creador operan con una unidad; no existen tablas/API de grupos de programación. No reconstruir rutas, flota, conductores, recurrencia o plantillas.
Diseño próximo: relación de grupo sobre programaciones existentes, publicación atómica de todas las unidades con horarios propios, misma ruta/tarifa/duración y conductor automático o explícito por unidad. Registros departures/asientos/QR siguen independientes; recurrencia/ancla0046 reutilizadas. Revisión sin escrituras, permisos por empresa, conflictos internos/externos e idempotencia.08.06 retorno queda pendiente.
Fuentes: standard-recurring.mjs(validación/operaciones), standard-route-offers.mjs, standard-pilot.mjs; pilot/app.mjs/trip-wizard.mjs/schedule-templates.mjs y paso de unidad. Preparar0047 aditiva solo si relación necesaria; no duplicar infraestructura. Evitar N consultas por unidad: comprobar recursos/conductores en bloque y crear mediante JSON/batches acotados dentro de límites D1; probar cuatro unidades/horarios y escala100unidades. UI progresiva dentro del flujo actual y navegación existente.
Avance:14pruebas dirigidas de recurrencia/conductor pasan con helpers nuevos. Primera prueba API:4unidades/28salidas, revisión sin escrituras, persistencia, idempotencia y aislamiento pasa.0047aditiva vincula grupos con programaciones existentes. API /api/program-groups y /preview, operaciones JSON constantes, permisos trips.write dentro de transacción. UI optativa en paso Unidad, horarios propios y revisión por unidad.
Siguiente inmediato: ampliar concurrencia/escala/conflictos, interacción y capturas móvil/escritorio; suite completa/11CI/deploy/health/assets. No detenerse al cerrar un ID ni reabrir cierres sin fallo.

## Último cierre08.03 — VALIDADA(software)
Fuente7750886 / Actions47150480945 verify+deploy SUCCESS;110backend+11navegadores; health0046_recurrence_intervals/workspace-recurrence-intervals-v1/D1/R2true/pagosdisabled; seis assets exactos y Pages intacto.
Evidencia única docs/RECURRENCE_INTERVALS.md. Calendarios/renovación concurrente, QR conservado, noches/mes/año/bisiesto, reloj de prueba aislado y capturas390/1280. Sin datos borrados. Plantillas08.01 y rutas07.02 ya cerradas.

## Límites
171tareas/GROUND/historia intactos.09.03-PAG, perfiles en privados sin departure y aceptación física pendientes. No certificar teléfonos/cámaras/GPS/vehículos mediante fixtures. V1/V2/Pages/datos/infraestructura protegidos; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo según plan.
