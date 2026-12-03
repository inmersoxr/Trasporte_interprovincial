# 08.07 — Recuperación automática de conductores

Estado: EN PRUEBAS. Base160a4258f5b763594c0655b9d67c31e3cf87ada9; no cambio de código de producto, esquema, interfaz ni configuración. Se reutiliza la implementación publicada0048 antes de proponer reconstrucciones.

## Implementación comprobada

-`standard-schedule-drivers.mjs`: elección explícita > ventana temporal > habitual; null representa sin asignar. Resuelve cada salida según la hora real y la fecha de Ecuador, valida empresa/perfil/licencia y conflictos. No sustituye el conductor habitual al elegir otro para una salida.
-`standard-program-groups.mjs`: usa ese resolver para cada unidad/trayecto, devuelve nombres en la revisión y publica snapshots mediante triggers existentes. Preview no inserta rutas/salidas ni asignaciones.
-`standard-schedule-return-renewal.mjs` y `standard-recurring.mjs`: conservan las políticas de cada programación; resuelven de nuevo cada fecha futura y no alteran asignaciones históricas.
-`pilot/program-units.mjs`: Automático según la fecha, selección explícita y sin asignar; revisión consume los mismos campos driverName/driverId del backend. Interfaces existentes sin cambios; capturas e interacción de08.06 conservadas.
-Agendas y permisos existentes: cada conductor accede a sus asignaciones; capacidad trips.write de empresa protege grupos y gestión de programación. Conductores sin esa capacidad no acceden a configuraciones del grupo.

## Validación específica

`cloudflare-dev/tests/schedule-driver-recovery.test.mjs`: dos cuentas independientes vinculadas a fichas de conductor. Habitual A; periodo temporal B durante el segundo día. Una ida22:00 con regreso00:00 recupera A/B respectivamente. La revisión devuelve ambos nombres sin insertar departures; publicación y renovación producen14snapshots: B solo en las salidas de su día, A en las demás. Comparación exacta de las agendas autorizadas con esos snapshots; acceso a configuración del grupo403 para ambos conductores. Conductor habitual de la ficha permanece A. Otro periodo temporal se supera mediante elección explícita A y regreso sin asignar; override y suppress_default_driver persisten y no se inventa una asignación para el regreso.

Cinco pruebas dirigidas5/5PASS41.826s: driver-periods (dos casos), habitual-driver, recurring-driver y caso nuevo de recuperación nocturna. Las cuatro existentes también verifican licencias, cambio de habitual, concurrencia, reservas/QR preservados, perfiles ajenos, revocación, periodos y renovación. No se han reducido suites ni aserciones ni sustituido pruebas por capturas.

Suite completa, CI y comprobación de publicación pendientes. La versión de producto permanece0048/workspace-recurring-returns-v1. No se han registrado conductores ni vehículos físicos ni se certifica GPS real mediante fixtures. La aceptación física conserva su estado pendiente.
