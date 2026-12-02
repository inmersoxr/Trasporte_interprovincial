#06.02/06.04/06.07 — diseño pendiente de asignaciones por periodo

Estado VALIDADA(software de salidas/series) y publicada0044/e561e7b. Dependencia0043/d973af6 cerrada y publicada. Implementación por docs/DRIVER_PERIODS.md. El diseño siguiente se conserva como referencia de aceptación.

## Reutilización y prioridad
Usar vehicles.default_driver_id, standard_drivers, override/suppress de departures y plantillas0041; snapshot standard_departure_drivers y historial0043. Selección explícita(incluida sin asignar) > periodo aplicable a unidad/fecha > habitual. No reinterpretar overrides históricos como automáticos. No crear usuarios, roles o fichas duplicadas.

## Persistencia propuesta
Periodo asociado a empresa, vehículo y conductor; intervalo UTC semiabierto, estado, revisión, autor, motivo y auditoría. Formulario local de fechas incluye el último día usando límite superior al día siguiente. Rechazar periodos activos superpuestos para una misma unidad mediante SQL, sin impedir que un conductor atienda unidades distintas con viajes no solapados.

## Resolución y cambios existentes
Un único criterio de resolución para publicar individualmente, generar/renovar recurrencia y reasignar automáticamente. La creación individual hoy guarda el habitual como override incluso si no se envía: corregir esa distinción para los registros nuevos, conservando los históricos. El creador debe ofrecer automática frente a específica/sin asignar, no enviar silenciosamente el habitual como elección manual.

Aplicación a futuras salidas automáticas requiere vista previa, confirmación, revisión/CAS y lote atómico: historial original, desactivación temporal de slots afectados, actualización de asociaciones, validación SQL al reactivar. Si hay licencia vencida o conflicto de conductor/vehículo, revertir todo, sin mezcla parcial. No tocar iniciadas, finalizadas ni elecciones explícitas. Boletos/asientos/QR permanecen y las agendas reflejan el conductor efectivo.

## UX
Desde ficha de vehículo, acción contextual Asignaciones; lista acotada de periodos y añadir periodo. Recuperar conductor existente, fechas y motivo. Vista previa enumera únicamente las salidas afectadas y conflictos. Cambiar/cancelar periodo conserva su historial. No añadir otra familia de navegación ni matriz general de botones.

## Criterios de aceptación pendientes
- Cruce de periodos concurrentes rechazado por base de datos.
- Resolver los bordes locales de fecha en Ecuador y prioridad explícito/periodo/habitual.
- Publicación individual, recurrencia y renovación usan el mismo conductor por fecha.
- Conductor puede pasar temporalmente a otra unidad sin duplicar ficha.
- Conflicto de horario/licencia/empresa y revocación de permisos revierten el lote.
- Aplicación futura conserva reservas y QR; viajes iniciados/finalizados no cambian.
- Cuenta anterior pierde acceso a la salida reasignada; nueva cuenta autorizada recibe agenda.
- Error/red caída conserva formulario; reintento no crea periodos ni cambios duplicados.
- Interacción móvil/escritorio y despliegue comprobados antes de VALIDADA.
