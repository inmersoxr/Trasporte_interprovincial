#06.05 — identificación de asignaciones pendientes

Estado VALIDADA(software de lista) y publicada cda82c5/7150342. Parte de la aplicación actual, esquema0044 sin migración nueva. La revisión del Worker de este incremento es workspace-assignment-status-v1; no está publicada al registrar este documento.

## Auditoría y reutilización
La API ya distinguía assigned_driver_name del responsable laboral mediante COALESCE, pero la lista solo mostraba driver_name como Responsable, pudiendo ocultar que faltaba conductor. Se añade employee_name a la misma lectura autorizada de viajes; no se crean personas ni asociaciones nuevas. Mismas vistas de acceso por organización/salida y permisos existentes.

## UX y comportamiento
Operación identifica Conductor pendiente en una salida publicada sin conductor. La familia de filtros existente incorpora Sin conductor únicamente cuando es pertinente o está seleccionada. Separación explícita de Conductor y Responsable del servicio; una ficha de conductor sin cuenta es una asignación válida, sin requisito de invitación ni nueva restricción para el piloto.

Opciones de la salida → Asignar conductor abre el editor existente, con título contextual y motivo inicial comprensible. Se guardan conductor/horario/vehículo mediante el endpoint atómico ya validado, conservando reserva/QR/permisos. El responsable laboral permanece vinculado después de asignar conductor. No se añaden pestañas ni sistemas de roles.

Al resolver la última pendiente se conserva el filtro y se muestra un estado vacío preciso. Publicar un viaje restablece Todos para mostrar la nueva salida: antes un filtro anterior podía ocultarla aunque estuviera guardada. Se mantienen los cinco destinos de navegación, móvil/escritorio y scroll interior.

## Validación local
API6/6PASS35.89s: reasignación, periodos, permisos y salud. WorkspacePASS85.66s: crear una salida sin conductor pero con responsable, filtrar, mostrar ambos conceptos separados, asignar perfil y comprobarD1, conservar responsable, reflejar cero pendientes y publicar desde ese filtro mostrando el nuevo viaje. Capturas390/1280 revisadas. Solo la frase del estado vacío se ajustó después a en esta lista para no sugerir cobertura mayor que la vista; CI comprobará el texto definitivo.

## Límites del alcance
La lectura de viajes de la operadora sigue limitada a300registros, como antes del incremento. El filtro se refiere a la lista cargada; no afirmar un total global de pendientes a partir de ella. Paginación/filtro de servidor sin truncamiento silencioso para cooperativas grandes queda vinculado a09.03-PAG antes de cerrar validación de escala. No se modifica disponibilidad ni inventario de asientos. Servicios privados sin departure mantienen su integración de perfiles pendiente. No es prueba de dispositivos/vehículos físicos.

## Siguiente tarea
06.08: validar cambio del habitual con reservas/salidas existentes, selección explícita, periodos y nueva publicación; reutilizar campo y endpoint existentes. No sustituir snapshots ni construir otro sistema de asignaciones.

Cierre remoto06.05/06.08: commits cda82c587e7d43b28a38513c513a1c73d84fe930 y7150342c53a00ff866cf5599f3fcfe3e6d166295 publicados; Actions46967753420 verify+deploy SUCCESS,93/93backend y11/11navegadores. Salud0044_driver_periods/revisionworkspace-assignment-status-v1/D1true/R2true/pagosdisabled. App/resources/departure-editor/CSS públicos idénticos a fuente. Pages conserva sha2566501902d…f5c17. Sin nueva migración ni infraestructura. Preservar límites09.03-PAG, servicios privados sin departure y pruebas físicas; no cerrar fase06 global por este incremento.
