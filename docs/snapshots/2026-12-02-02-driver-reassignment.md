# Reasignación contextual de salidas — 2026-12-02

## Alcance y reutilización
Tareas06.03/06.06/06.09/06.10: base de reasignación individual; no cierra la fase06 ni implementa todavía periodos temporales06.02/06.04/06.07. Reutiliza departures, standard_departure_drivers, standard_vehicle_slots, standard_service_changes, layouts, inventario y permisos de organización. No añade aplicaciones, cuentas, datos de ejemplo ni cobros.

## Diagnóstico comprobado
Un caso aislado reprodujo dos salidas del mismo conductor en unidades distintas: cambiar la primera al horario de la segunda era aceptado (200, un par superpuesto). El guard SQL existente protegía INSERT, pero no UPDATE del horario. Además, el guard histórico0024 rechazaba modificar una salida autorizada por el piloto0031. Se conserva la distinción entre habilitación de piloto y aprobación documental.

## Implementación
Migración compatible0043: historial de asignaciones con conductor anterior/nuevo, nombre, autor, fecha, motivo y metadatos originales; guards de conductor/empresa/licencia y solapamiento en actualizaciones; guard de layout que protege asientos retenidos/confirmados; details_json en el historial existente para conservar vehículo/layout anteriores. Las vistas de autorización impiden que una cuenta heredada del vehículo conserve un viaje explícitamente reasignado o sin conductor.

POST /api/departure-change mantiene conductor actual por defecto, permite elegir otro, usar el habitual del vehículo elegido o dejar sin asignar. CAS por revisión e idempotencia existentes. Horario, vehículo, conductor, layout, comunicaciones e historial se guardan atómicamente; conflicto revierte todo. Cambiar a una unidad menor o con asientos bloqueados incompatibles se rechaza. La nueva unidad aporta su snapshot real; boleto, QR, precio pagado y asiento ocupado permanecen. No se permite reducir la capacidad de la ficha mientras una salida activa siga ofreciendo más plazas; la corrección masiva de futuras instancias sigue pendiente en programación.

GET /api/departure-driver-history?departureId requiere trips.write. No concede permisos ni permite consultar otra empresa. Dashboard distingue conductor asignado de responsable laboral; al desasignar no muestra la cuenta habitual como si siguiera conduciendo.

## UX
Operación → Opciones de la salida → Editar salida. Misma herramienta en Standard y Premium, sin nueva pestaña principal. Vehículo, salida/llegada, conductor y motivo; historial contextual, cabecera y Guardar/Cancelar persistentes, scroll interior. Error conserva campos. Pantalla Standard de cambios reutiliza los mismos campos; se corrigió un campo de precio oculto pero habilitado que impedía enviar cambios de salida por validación nativa. Mantiene funcionalidades de rutas/privados.

## Verificación
Pruebas locales con Worker/SQLite y sesiones independientes: dos cambios simultáneos, conductor ocupado, licencia, empresa ajena, conductor sin permiso de gestión, pérdida/recuperación de acceso, reintento antiguo, historial, QR/reserva conservados. Cambio a vehículo incompatible, layout real, asiento bloqueado, venta concurrente contra reducción de unidad y fecha repetida de recurrencia. Guards SQL se comprueban directamente además del API.

Recorridos Chromium390/1280: editor contextual, conflicto conservando datos, cambio válido, historial, agenda, permisos, cuatro posiciones GPS de fixture; pantalla existente con503 y reintento sin perder formulario. Las coordenadas son fixtures, no evidencia de GPS físico. Resultados finales y publicación se registran en TESTS/PROGRESS.

## Límites y continuación
Asignaciones por periodo, resolución automática por fecha y edición masiva futura pendientes. No declarar fase06 completa. No se han probado conductores/vehículos/teléfonos físicos por este incremento. Preserva Pages/V1/V2, pagos desactivados y demás datos. Publicar exclusivamente la rama activa mediante el pipeline existente; verificar deploy, no solo build.

Cierre local:90/90suitePASS414.97s; workspacePASS85.9s. Guard SQL final de capacidad protegido y comprobado directamente:2/2focalizadosPASS16.9s. Publicación/CI0043 pendientes al crear este commit; comprobar PROGRESS para cierre remoto.

Cierre remoto2026-12-02: d973af6/Actions46950868266 verify+deploy SUCCESS,90pruebas backend y11navegadores; PR46950889857 SUCCESS. Salud0043/D1/R2true/pagosdisabled; módulos públicos exactos y Pages intacto. Continuar06.02/06.04/06.07 por docs/DRIVER_PERIODS_PLAN.md, aún no implementadas.
