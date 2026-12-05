# Crear viaje y programación vinculada

Incremento2026-12-01. IDs02.02–02.07,07.01/03/04/05/06/09/10,08.02/03/07/08/09/10/11. No cierra fases07/08 completas.

Se reutilizan pilot/app, demo-template, route-editor, standard-pilot, standard-recurring y recursos de la misma empresa. Tres pasos: recorrido/fecha/salida/llegada/frecuencia; vehículo y conductor; tarifa, embarque y opciones de ruta. Controles secundarios progresivos, una acción principal, menú persistente y scroll interno en móvil/escritorio. No se exige cuenta de conductor ni invitación para registrar la ficha.

La frecuencia predeterminada es Una vez. Diaria/Semanal/Mensual requieren fecha final elegida y revisión explícita; semanal permite seleccionar días. La duración se calcula con salida/llegada, incluido cruce de medianoche. Las paradas utilizan esa duración. Nunca se publican salidas predeterminadas al crear una empresa.

Endpoints existentes: POST /api/pilot/preview (sin escrituras de viajes), POST /api/pilot/publish, POST /api/recurring-schedules y renovación cron existente. La revisión muestra cantidad, fechas de salida/llegada, vehículo, conductor y precio. Volver a editar conserva campos; confirmar usa la misma clave idempotente. El alta en línea de un vehículo queda seleccionada para que un reintento no duplique la unidad.

Migración0041 aditiva: driver_override_id y suppress_default_driver en standard_recurring_schedules; validaciones SQL de empresa y licencia para conductor explícito. Plantilla y nuevas salidas conservan el conductor elegido, sin cambiar el habitual del vehículo. No asignar mantiene ese estado también en renovaciones. La validación comprueba vigencia hasta la última salida y conflictos; los triggers existentes mantienen exclusión atómica al insertar los intervalos. Roles de programación reciben únicamente los datos de conductor necesarios cuando no tienen permiso de gestionar fichas.

Estado inicial EN PRUEBAS. No se han publicado estos cambios por el solo hecho de compilarlos. Evidencias y despliegue se registran en TESTS/PROGRESS y snapshot correspondiente. No hay migraciones destructivas, duplicación de infraestructura ni cambios de pagos/Pages/V1/V2.

Pendientes conservados: ida/retorno por lote, múltiples vehículos por plantilla, intervalos configurables, duplicación y modificación de futuras instancias con reservas, calendario mensual y pruebas físicas de operación. Las capturas y coordenadas emuladas de pruebas no acreditan vehículos, cámaras ni GPS reales.


Cierre local:85/85 pruebas funcionalesPASS y4/4 recorridos navegadorPASS. Tras el ajuste visual, workspacePASS72.9s y repeticiónPASS75.5s con captura sin transiciones; colores activos móviles comprobados (texto amarillo sobre fondo oscuro). Un recorrido interrumpido alrededor de la reconexión del entorno agotó15s al segundo empleado; la instrumentación añadió trazas únicamente de comandos de empleados de fixtures y la repetición completa pasó. No se cambió lógica empresarial sin causa comprobada ni se presenta ese fallo como corrección de producto. CI debe repetir el recorrido. Capturas revisadas en docs/evidence/2026-12-01/trip-wizard-390.webp y trip-wizard-1280.webp. Publicación0041 todavía pendiente de Actions; siguiente tarea según dependencias del plan, sin volver a limpieza de etiquetas.


Publicación confirmada de Crear viaje:2be3b82add7781d72294d00e33867684f6bb4c03,Actions46770480324 verify/deploySUCCESS. Health público0041_recurring_drivers,revisionworkspace-trip-planning-v1,D1/R2true,pagosdisabled. /pilot/trip-wizard.mjs público idéntico al fuente (cmpPASS). La consulta urllib sin agente recibió403; curl y la verificación de despliegue confirman funcionamiento, sin modificar protecciones Cloudflare. Fuente localab00f39 reconciliada por equivalencia de árbol con commit canónico2be3b82.
