# Asignaciones temporales de conductor

Estado: VALIDADA en software de salidas/series y publicada en Cloudflare por e561e7b/Actions46961760192. Schema0044. Pruebas físicas y alcance privado sin departure pendientes.

## Alcance06.02/06.04/06.07
Desde Flota → más opciones de una unidad → Gestionar periodos, seleccionar conductor existente y fechas inclusivas. La revisión indica qué salidas automáticas futuras cambiarán; guardar aplica el periodo y las reasignaciones en una sola transacción. Editar o cancelar conserva el historial y vuelve a resolver la asignación correspondiente. No crea vehículos, perfiles ni cuentas duplicadas, ni concede roles.

Prioridad: elección específica de la salida(incluida sin asignar) > periodo temporal aplicable a la unidad/fecha > conductor habitual. Conserva los overrides históricos como elecciones explícitas. Para nuevas publicaciones, Automático según la fecha omite el override; seleccionar un nombre constituye elección específica. La revisión de publicación identifica el conductor efectivo de cada fecha.

No modifica salidas iniciadas/finalizadas, elecciones específicas ni datos de reservas. La asignación automática ya publicada se materializa por salida; el periodo se aplica a futuras salidas publicadas únicamente mediante esta revisión/confirmación, y también se resuelve al generar nuevas salidas/renovaciones. El fin del periodo recupera al habitual para fechas posteriores; no reescribe el historial pasado.

## Reutilización
Mismos vehicles, standard_drivers, departures, plantillas0041, slots, historial de conductor0043, standard_service_changes y notificaciones. Vista SQL standard_vehicle_driver_windows constituye el criterio compartido de prioridad para validación y trigger de publicación. standard-driver-resolution.mjs, validateScheduleDriver y la reasignación individual utilizan esta resolución por fecha.

## Persistencia y permisos
Migración0044 aditiva: standard_driver_periods y standard_driver_period_events. Claves de organización/unidad/conductor; intervalos UTC semiabiertos con fechas locales Ecuador. Guards SQL rechazan solapamientos activos en la misma unidad, cambios de identidad/empresa y licencia no vigente hasta el último día. Cancelar conserva filas y auditoría. Cada evento guarda configuración anterior y posterior(conductor, fechas, estado, revisión y motivo), también si todavía no había salidas publicadas.

GET/POST /api/driver-periods requieren fleet.write y trips.write. Validación de ambos permisos dentro de la transacción. No hay nuevos endpoints públicos ni identificadores que deba introducir una persona. Las agendas y el acceso utilizan el conductor efectivo de cada salida mediante las vistas de organización existentes.

Vista previa sin escrituras; hash ligado a la empresa, unidad, periodo concreto, intervalo y revisiones del vehículo/periodos/salidas afectadas. Guard SQL del evento verifica estas revisiones y el conjunto completo de salidas, incluso si se añade una entre la revisión y la transacción. Detecta también un embarque concurrente. Claves de idempotencia existentes evitan repetir el periodo, historial o reasignaciones al reintentar.

## Integridad y rendimiento
Se desactivan temporalmente los slots afectados dentro del lote, se conserva cada asignación anterior en0043, se actualizan asociaciones y se reactivan los slots con los guards de vehículo/conductor vigentes. Cualquier conflicto revierte también el periodo y los eventos. No altera asientos, precio pagado, QR ni identidad del viaje. Una notificación informa a las reservas confirmadas.

Consultas agrupadas de perfiles, conflictos y pasajeros; escrituras por JSON/bulk en lugar de consultas por cada salida. Límite de revisión500salidas por unidad/periodo; pide dividir periodos mayores. Cada parámetro JSON conserva límites de bindings D1. Periodos de hasta366días y licencia vigente para su fecha final.

## UX
Editor con cabecera/acciones persistentes y scroll interior. Lista de periodos e historial; una acción principal por estado: Nuevo periodo → Revisar cambios → Guardar asignación. Edición/cancelación contextual, confirmación con conductor anterior/nuevo por salida y retorno a los campos conservados. Los errores mantienen el formulario y la vista de revisión. Un fallo de conexión muestra un mensaje comprensible. Si cambió la planificación, Actualizar revisión recalcula sin guardar y exige confirmar nuevamente; conserva los campos y recupera la revisión actual. Si otro integrante canceló el periodo, la revisión lo advierte y una posible reactivación requiere una acción explícita. reintento de guardar conserva la clave del comando. Mantiene cinco familias y no añade otra pestaña principal.

## Verificación y límites
Pruebas Worker/SQLite: prioridad, fechas locales, override/sin asignar, nuevas publicaciones, recurrencia y renovación, licencia, otra organización, conflictos, vistas previas obsoletas, dos cambios concurrentes, SQL directo de solapamiento y embarque, QR/asiento/precio/historial y cuentas independientes. Resultados finales de navegador y publicación se registrarán en TESTS/PROGRESS.

No representa validación de conductores/vehículos físicos ni Android/GPS de fondo. No reinterpreta publicaciones históricas explícitas; modificar su asignación requiere la herramienta individual existente. Asignaciones de perfiles de conductor para servicios privados sin departure, y la edición masiva general de calendarios, mantienen su alcance pendiente del plan.

## Siguiente diferencia06.05/06.08 (pendiente)
La respuesta de viajes ya distingue assigned_driver_name de la persona responsable laboral. La lista actual todavía puede mostrar solamente al responsable sin indicar la ausencia de conductor: resolverlo desde esa información existente, sin hacer obligatoria una cuenta/invitación ni bloquear el piloto. Añadir identificación contextual de salidas pendientes y acceso al editor de salida reutilizado; una ficha de conductor sin cuenta sigue siendo una asignación válida.

El habitual se puede editar desde la ficha y aplica a nuevas publicaciones; validar explícitamente ese cambio con salidas existentes. No cambiar silenciosamente snapshots históricos ni sobrescribir elecciones explícitas. Si se ofrece aplicar el habitual a futuras salidas automáticas, exigir una revisión como la de periodos, reutilizando guards/historial y conservandoQR. No declarar este alcance completado por la entrega0044.

Cierre remoto0044: e561e7bc19d6af883170c47ffa51e71ae8fb7809(funcional740bd3d), Actions46961760192 verify+deploy SUCCESS;92/92backend y11/11recorridos de navegador. D1 migrada0044_driver_periods; salud pública workspace-driver-periods-v1/D1true/R2true/pagosdisabled. Cinco archivos públicos(driver-periods/resources/app/trip-fields/pilot.css) idénticos byte a byte a fuente. Pages200/sha2566501902d…f5c17 sin cambios. No se crearon datos públicos ni infraestructura duplicada. Pruebas físicas y resto de fase06 permanecen pendientes.
