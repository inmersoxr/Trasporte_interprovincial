# 08.04 / 08.05 — Programación de varias unidades

Estado: VALIDADA(software). Fuente dd355befe782a97ec759309eac8c539f726b55a8 / Actions47159133881 verify+deploySUCCESS;113backend+11navegadores. Health0047_program_groups/workspace-program-groups-v1/D1/R2true/paymentsdisabled; cinco assets exactos y Pages intacto. Evidencia única docs/PROGRAM_GROUPS.md. Base de restauración a5c698ae7660367f5615b67b8a90265c773fe692. No cierre global de fase08 ni de pruebas físicas.

## Alcance y reutilización

Un grupo vincula programaciones ordinarias; no sustituye flota, conductores, rutas, departures, reservas, QR ni renovación. Cada unidad tiene horarios y conductor automático/expreso/sin asignar independientes. Recorrido, tarifa, duración, frecuencia, intervalo y periodo son comunes. Una sola confirmación publica el conjunto atómicamente. Una vez sigue siendo la opción inicial; varias unidades es una elección explícita dentro de Unidad para recurrencias. El regreso recurrente corresponde a08.06, pendiente.

- `cloudflare-dev/standard-program-groups.mjs`: POST `/api/program-groups/preview`, POST `/api/program-groups`, GET `/api/program-groups/:id`. Sesión y capacidad `trips.write` de la empresa; el guard también se ejecuta dentro de la transacción. Reintentos con mismo usuario/requestId/contenido devuelven el grupo original; contenido distinto409.
- `standard-schedule-drivers.mjs`: resolución compartida por unidad y fecha, perfiles propios activos/licencia vigente, conflictos internos/externos. El endpoint anterior y cron usan el mismo helper.
- `standard-schedule-operations.mjs`: tres statements parametrizados JSON para definiciones, departures y slots. El endpoint anterior reutiliza este constructor; renovación permanece compatible.
- `standard-route-offers.mjs`: validación compartida de recorrido/terminales/precio/paradas; vehículos precomprobados por lote, sin consultar por unidad. Las rutas nuevas conservan la relación existente una ruta–una unidad.
- `sync-service/migrations/0047_program_groups.sql`: solo tablas padre/miembros e índice/guards de alcance; conserva todos los registros existentes. Miembro único por programación, posición y trayecto; claves foráneas existentes. No cambios destructivos.
- `pilot/program-units.mjs`, `pilot/app.mjs`, `pilot/pilot.css`: selección optativa de recursos registrados, salida y conductor por unidad, revisión por unidad antes de guardar y conservación de datos al volver a editar. Barra inferior/lateral y formulario progresivo existentes.

## Límites operativos

1–100unidades distintas; cada programación conserva el límite existente90salidas. Máximo2000salidas por grupo, solicitud64KiB. Validación de recursos y operaciones SQL en bloque, sin una consulta/statement por vehículo. Constraints/triggers existentes de slots, conductor, recurrencia y habilitación siguen activos. Conflicto en una unidad o fallo tardío revierte también rutas nuevas, programaciones, departures, slots, miembros, comando y auditoría.

Los recorridos/asientos de cada salida siguen siendo independientes y usan el inventario compartido actual. No se publica flota preasignada ni se crean cuentas, invitaciones o vehículos automáticamente al seleccionar el modo múltiple. Las plantillas existentes siguen recuperables; duplicación/gestión futura de grupos se completa en sus tareas posteriores.

## Evidencia local

-14/14pruebas dirigidas de recurrencia/conductores/intervalos pasan tras extracción compartida,52.772s.
-`tests/program-groups.test.mjs`:3/3PASS21.574s. Cuatro unidades/28salidas; revisión sin escrituras; dos reintentos concurrentes misma clave devuelven el mismo grupo; persistencia/horarios; precio diferente misma clave409; recursos duplicados400; acceso ajeno403; conductor ajeno403 y conflicto interno409. Horarios consecutivos de un mismo conductor válidos.100unidades/700salidas: dos publicaciones simultáneas devuelven200/409 y solo700departures. Fallo inducido al insertar miembros (después de rutas/salidas/slots) revierte todas las tablas. Primer test esperaba500; se corrigió la expectativa al contrato503 con error público genérico ya existente, sin cambiar manejo de errores ni reducir aserciones.
-Recorrido completo existente de workspace ampliado: PASS96.429s; conserva todas sus interacciones previas y añade cuatro unidades/12salidas, horarios/conductores propios, revisión sin escrituras, retorno a editar sin pérdida y publicación persistente. Capturas390/1280 revisadas; revisión visual final y recorrido posterior PASS117.580s. Encabezados por unidad, selector de conductor general oculto al usar horarios propios, grilla de dos columnas en escritorio. Revisión compacta con lista interna desplazable y confirmación visible390/1280. Capturas en docs/evidence/2026-12-03/program-units*.png.
-GROUND navegador PASS29.342s.
-Comprobación adicional360px: mismo workspace con bucles de ancho sustituidos temporalmente por360, sin modificar la suite original ni sus aserciones; PASS93.246s. Archivo temporal retirado tras finalizar. Capturas adicionales360px conservadas y revisión visual realizada.
-Suite completa local113/113PASS630.408s.CI113/113PASS137.223s y11recorridos navegadorPASS. Verifyjob144441382559 y deployjob144446208969SUCCESS; restore-check144446211434omitido porque no se solicitó restauración. Publicación efectiva y comprobación pública:0047_program_groups/workspace-program-groups-v1/D1/R2true/paymentsdisabled. App/program-units/publication-review/pilot.css y standard/recurring byteexactos. Pages SHA256 6501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17sin cambios. No certificar pruebas físicas ni GPS real con fixtures.

## Compatibilidad y reversión

No modifica V1/V2/Pages, pagos, reservas, boletos, manifiestos, mapas, navegación ni entidades empresariales existentes. Reversión de aplicación al SHA anterior sin borrar0047 o sus datos; detener publicaciones de grupo antes de revertir. La migración aditiva no requiere restaurar D1 ni R2. Se reutilizan bindings y dominios actuales; no se han creado recursos Cloudflare nuevos. Pagos reales continúan deshabilitados. GPS/cámara/dispositivos y cuatro vehículos reales permanecen sujetos a aceptación humana.
