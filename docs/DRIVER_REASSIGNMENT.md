# Reasignación contextual de salidas — 2026-12-02

## Alcance y reutilización
Tareas06.03/06.06/06.09/06.10: base de reasignación individual; no cierra la fase06 ni implementa todavía periodos temporales06.02/06.04/06.07. Reutiliza departures, standard_departure_drivers, standard_vehicle_slots, standard_service_changes, layouts, inventario y permisos de organización. No añade aplicaciones, cuentas, datos de ejemplo ni cobros.

## Diagnóstico comprobado
Un caso aislado reprodujo dos salidas del mismo conductor en unidades distintas: cambiar la primera al horario de la segunda era aceptado (200, un par superpuesto). El guard SQL existente protegía INSERT, pero no UPDATE del horario. Además, el guard histórico0024 rechazaba modificar una salida autorizada por el piloto0031. Se conserva la distinción entre habilitación de piloto y aprobación documental.

## Implementación
Migración compatible0043: historial de asignaciones con conductor anterior/nuevo, nombre, autor, fecha, motivo y metadatos originales; guards de conductor/empresa/licencia y solapamiento en actualizaciones; guard de layout que protege asientos retenidos/confirmados; details_json en el historial existente para conservar vehículo/layout anteriores. Las vistas de autorización impiden que una cuenta heredada del vehículo conserve un viaje explícitamente reasignado o sin conductor.

POST /api/departure-change mantiene conductor actual por defecto, permite elegir otro, usar el habitual del vehículo elegido o dejar sin asignar. CAS por revisión e idempotencia existentes. Horario, vehículo, conductor, layout, comunicaciones e historial se guardan atómicamente; conflicto revierte todo. Cambiar a una unidad menor o con asientos bloqueados incompatibles se rechaza. La nueva unidad aporta su snapshot real; boleto, QR, precio pagado y asiento ocupado permanecen. Un guard SQL protege además frente a reducción concurrente de capacidad de la ficha. No se permite reducir la capacidad de la ficha mientras una salida activa siga ofreciendo más plazas; la corrección masiva de futuras instancias sigue pendiente en programación.

GET /api/departure-driver-history?departureId requiere trips.write. No concede permisos ni permite consultar otra empresa. Dashboard distingue conductor asignado de responsable laboral; al desasignar no muestra la cuenta habitual como si siguiera conduciendo.

## UX
Operación → Opciones de la salida → Editar salida. Misma herramienta en Standard y Premium, sin nueva pestaña principal. Vehículo, salida/llegada, conductor y motivo; historial contextual, cabecera y Guardar/Cancelar persistentes, scroll interior. Error conserva campos. Pantalla Standard de cambios reutiliza los mismos campos; se corrigió un campo de precio oculto pero habilitado que impedía enviar cambios de salida por validación nativa. Mantiene funcionalidades de rutas/privados.

## Verificación
Pruebas locales con Worker/SQLite y sesiones independientes: dos cambios simultáneos, conductor ocupado, licencia, empresa ajena, conductor sin permiso de gestión, pérdida/recuperación de acceso, reintento antiguo, historial, QR/reserva conservados. Cambio a vehículo incompatible, layout real, asiento bloqueado, venta concurrente contra reducción de unidad y fecha repetida de recurrencia. Guards SQL se comprueban directamente además del API.

Recorridos Chromium390/1280: editor contextual, conflicto conservando datos, cambio válido, historial, agenda, permisos, cuatro posiciones GPS de fixture; pantalla existente con503 y reintento sin perder formulario. Las coordenadas son fixtures, no evidencia de GPS físico. Resultados finales y publicación se registran en TESTS/PROGRESS.

## Límites y continuación
Asignaciones por periodo, resolución automática por fecha y edición masiva futura pendientes. No declarar fase06 completa. No se han probado conductores/vehículos/teléfonos físicos por este incremento. Preserva Pages/V1/V2, pagos desactivados y demás datos. Publicar exclusivamente la rama activa mediante el pipeline existente; verificar deploy, no solo build.

## Siguiente dependencia: asignación por periodo
Reutilizar standard_drivers y default_driver_id; no crear otra ficha de conductor. Prioridad: elección explícita de la salida (incluida desasignación) > periodo temporal aplicable a esa unidad/fecha > habitual. Los viajes finalizados no cambian. Previsualizar futuras salidas automáticas antes de aplicar; las reservas conservan asientos/QR y cada cambio deja historial. Validar cruces de periodo por vehículo y conflictos reales de conductor con operaciones atómicas. Un periodo no concede cuentas ni roles; el acceso proviene de la ficha vinculada y la asignación efectiva.

Auditoría de dependencia: /api/departures actualmente materializa el habitual como driver_override_id incluso si el cliente no lo envía; el selector del creador también envía el habitual seleccionado. Antes de aplicar periodos debe distinguirse automáticamente/habitual de una elección explícita, sin reinterpretar registros históricos. Recurrencia0041 ya conserva override/null/suppress en plantilla y renovación: reutilizarla. Trigger ground_departure_driver0037 y validateScheduleDriver deben resolver la misma prioridad por fecha, sin reglas divergentes entre SQL y API. Este apartado describe trabajo pendiente, no implementación.

## Publicación y recuperación
Fuente d973af688dceb83739b6ccf89f964c5d4548150b. Actions46950868266(push) y46950889857(PR) en curso al registrar esta nota. D1 sigue0042 hasta que deploy aplique0043; no declarar desplegado por el commit. Recuperación: volver a la versión de Worker/frontend anterior mediante el procedimiento existente; no borrar0043 ni historial/datos. Las columnas/tablas son aditivas y0042 continúa registrada. Comprobar salud/inventario/permisos después de cualquier reversión.

Cierre remoto2026-12-02: d973af6/Actions46950868266 verify+deploy SUCCESS,90pruebas backend y11navegadores; PR46950889857 SUCCESS. Salud0043/D1/R2true/pagosdisabled; módulos públicos exactos y Pages intacto. Continuar06.02/06.04/06.07 por docs/DRIVER_PERIODS_PLAN.md, aún no implementadas.
