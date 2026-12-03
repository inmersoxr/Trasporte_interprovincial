#07.07/07.08 — diagnóstico previo de ida y regreso

Diagnóstico histórico previo.06.05/06.08 ya publicadas; ejecución actual y evidencias en docs/ROUND_TRIPS.md. Se conserva el razonamiento original sin confundirlo con el estado actual.

## Implementación actual comprobada por lectura
El creador pilot/trip-wizard.mjs y /api/pilot/preview/publish reciben una dirección y producen una ruta/salida o una plantilla recurrente. No se encontraron asociaciones persistentes round_trip/return_departure/return_schedule en las migraciones ni módulos Standard/Pilot. No basta con publicar dos solicitudes desde el navegador: un conflicto en el regreso podría dejar publicada solo la ida.

## Reutilización y dependencias
Reutilizar el creador por pasos, planSchedule, validación de ciudades/rutas/paradas, ventanas de conductor0044, snapshots de vehículo/asientos y slots. Publicar los dos trayectos con identificadores independientes y una única operación idempotente/atómica; cualquier conflicto debe revertir ambos. Mantener QR e inventario independientes por salida. No duplicar vehículos, conductores ni servicios de compra.

## UX prevista
Opción Incluir viaje de regreso en el contexto del itinerario. Mostrar sus campos solo al activarla, con controles ocultos deshabilitados. Recuperar unidad y asignación; permitir horario y tarifa específicos del regreso, punto de embarque y revisión de ambas direcciones. El operador elige los datos y confirma; no crear salidas preestablecidas ni semillas públicas.

La revisión debe resolver el conductor efectivo de cada fecha, incluido cambio de día/periodo temporal. El regreso no puede comenzar antes de llegar la ida. Si existen paradas intermedias comercializables, invertirlas únicamente con horarios válidos y revisión explícita; no copiar puntos/offsets incompatibles. Reutilizar el editor de rutas existente.

## Criterios pendientes
- Una publicación produce dos salidas reales; ambas visibles en catálogo/perfil según dirección.
- Capacidad/layout del vehículo reutilizado y asientos independientes.
- Conflicto de vehículo o conductor en cualquiera de los trayectos revierte toda la publicación.
- Dos sesiones concurrentes y reintento no duplican rutas/salidas.
- Reserva/QR/embarque de una salida no modifica la otra.
- Validación de licencia y prioridad explícito/temporal/habitual para ambas fechas.
- Error conserva campos; revisión no escribe; móvil/escritorio legibles y navegación existente.
- Frecuencias y vínculo con08.06 se implementan reutilizando plantillas, sin afirmar renovación pareada hasta comprobarla.

Una relación de grupo podría ser necesaria para reintentos/administración de pares, pero debe justificarse al implementar; no crear otra arquitectura de viajes ni base de datos.
