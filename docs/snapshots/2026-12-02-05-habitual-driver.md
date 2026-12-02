#06.08 — cambio del conductor habitual

Estado: funcionalidad existente reutilizada, validación local en curso. Sin nuevo sistema ni migración; continúa0044. Se publica junto con la mejora06.05 tras comprobar ambas, con commits identificables separados.

## Auditoría/reutilización
El selector de la ficha ya guardaba vehicles.default_driver_id mediante /api/pilot/vehicle. La publicación automática y las vistas de permisos reutilizan ese perfil, las ventanas temporales0044 y el snapshot de cada salida. No era necesario reconstruirlo ni duplicar perfiles. Se añade una explicación breve en la ficha para aclarar cuándo se aplica.

## Contrato funcional
Cambiar el habitual afecta a nuevas salidas automáticas cuando no hay un periodo temporal aplicable. Conserva la asignación materializada de viajes publicados y las elecciones específicas, incluido sin asignar. Para modificar una salida publicada existe el editor en Operación; para modificar futuras salidas automáticas por un intervalo, la revisión de periodos.

Un periodo temporal conserva prioridad sobre el habitual nuevo. Al terminar ese intervalo, una nueva salida recupera el habitual vigente. Cancelar un periodo mediante revisión explícita puede reasignar futuras salidas automáticas al habitual actual; no altera QR, asientos, precio ni viajes finalizados.

Cambiar el habitual no otorga permisos globales. Cada cuenta de conductor conserva acceso a las salidas que realmente le corresponden por su snapshot; una asignación heredada del vehículo no permite consultar las nuevas salidas de otro conductor. Una ficha sin cuenta sigue siendo válida para planificar.

## Validación
Prueba API PASS12.47s: cuentas independientes, una unidad con kilometraje y layout, reserva confirmada/QR, conductor habitualA→B, intento no autorizado403, repetición idempotente sin duplicar ni incrementar otra vez la revisión, snapshot previoA conservado, nueva publicaciónB, selección explícitaA y sin asignar preservadas, temporalC con prioridad y recuperaciónB al finalizar/cancelar mediante revisión. QR/precio/asiento/layout/km y pertenencia de reservas conservados.

Navegador: se valida desde la ficha real, con ayuda comprensible, guardar habitual, comprobar nueva revisión de publicación con conductor efectivo y mantener el snapshot anterior. Resultado final y capturas se registran en TESTS/PROGRESS; no declarar publicación antes de Actions.

## Límites
No cambia silenciosamente toda la programación futura al editar un campo. La edición/revisión explícita evita reasignar viajes inesperadamente. Integración de perfiles de conductor con servicios privados sin departure y validación física permanecen pendientes del plan.

Continuidad: HEAD local06.05=962cbd0, aún sin publicar; su export inmutable está en /tmp/assignment-status-export.json y parte de c3798b8. Crear commit separado06.08 al pasar navegador, exportarlo y publicar ambos en cadena de objetos GitHub con parent canónico correspondiente y una sola actualización CAS desde c3798b8, sin force. Conservar ambos commits; no sustituir la historia ni disparar despliegues duplicados.

Cierre local06.08: APIPASS12.47s yworkspaceintegradoPASS86.17s; selección de nuevo habitual desde ficha, persistencia, revisión con nombre efectivo al publicar, snapshot anterior conservado. El recorrido incluye además06.05, periodos,93serán ejecutadas enCI(incluida la nueva prueba de habitual) y11navegadores. Se reutiliza la función existente; única modificación de producto06.08 es aclarar su alcance en la ficha. Publicación pendiente.
