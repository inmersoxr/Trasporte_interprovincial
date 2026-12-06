# Premium y Super Premium en CONECTA

Incremento sobre `0aa91a8`. Reutiliza las cuentas de operador, la activación Premium, la suscripción vigente, el libro de reservas y los permisos empresariales. Las migraciones 0070 y 0071 añaden preferencias, informes, delegaciones y agentes de IA por empresa. La tabla comercial conserva los planes y precios vigentes. El propietario de plataforma puede conceder o retirar la habilitación de Super Premium a una empresa con Premium activo en desarrollo. Super Premium permite que el titular conecte un agente de IA propio o de un proveedor externo.

## Uso y controles

- **Premium.** El panel «Informes operativos» de la página existente consulta D1 para el día civil de Ecuador continental. Resume salidas y rutas, máximo de plazas ocupadas por tramo, reservas, pasajeros, personal, disponibilidad de flota registrada, mantenimiento e incidencias. Los importes se leen con `finance.read`. Los hechos incluyen la fecha de consulta. El porcentaje de ocupación y el resultado de referencia se identifican como estimaciones.
- **Informes programados de Premium.** La empresa elige hora de resumen y cierre, alertas y activación. Valores de referencia 06:00 y 20:00. El cron selecciona empresas con trabajo pendiente, recalcula datos desde D1 y registra informe y avisos autorizados en la misma transacción. Las alertas se revisan cada quince minutos y se deduplican por empresa, día y señal. Un fallo deja la entrega pendiente y programa un reintento con espera creciente. La bandeja existente muestra los avisos y retira su visibilidad si se revoca el permiso de lectura o el plan Premium.
- **Recomendaciones.** Señalan falta de conductor, ausencias que coinciden con turnos, mantenimiento vencido, incidencias abiertas y salidas llenas. Cada señal incluye su conteo y la revisión sugerida. La revisión confirmada queda en el registro de comandos. Las asignaciones, anulaciones y movimientos financieros siguen usando sus flujos empresariales existentes.
- **Alcance.** Se incorporó el acceso mínimo a informes y preferencias dentro de Premium. La fase posterior de interfaces y el piloto real conservan sus planes. Los pagos siguen simulados.

## Agente de IA de Super Premium

El titular registra un agente desde «Informes operativos → Agentes de IA» y copia una credencial de uso exclusivo del agente. CONECTA guarda un hash y registra la primera conexión al catálogo. La conexión utiliza el agente y el modelo que elija la empresa. Desactivar el plan o revocar el agente bloquea su credencial.

El agente envía `Authorization: Bearer <id>.<secreto>` a `GET /standard-api/api/premium/agent-tools` para obtener el catálogo y los esquemas de entrada autorizados. Para ejecutar una herramienta usa `POST` en la misma ruta, un `Idempotency-Key` UUID y el cuerpo `{operation, inputs}`. El alcance de empresa se obtiene de la credencial. Puede consultar operación e informes, leer agregados financieros si tiene autorización expresa y proponer la revisión de un informe. El titular puede confirmar o descartar una propuesta. La confirmación usa el comando auditado de CONECTA. El agente carece de permisos sobre cobros, cupos, asignaciones y cancelaciones.

La interfaz habilita la conexión y el control del agente. El proveedor o la ejecución de un modelo conversacional se configuran en el agente que utiliza la empresa. CONECTA ofrece sus herramientas empresariales y conserva la integración con Núcleo.

## Núcleo y ámbito empresarial

El publicador existente guarda las identidades de organización devueltas por Entity. Las capacidades consultan los registros autorizados en D1. Las proyecciones existentes conservan relaciones de organización, vehículos, empleados y viajes. Los informes financieros, las delegaciones y las preferencias quedan en D1.

| Capacidad | Entrada | Control |
|---|---|---|
| `conecta.business.read` | `delegationId`, `day` opcional | Datos operativos con `reports.read`. |
| `conecta.finance.read` | `delegationId`, `day` opcional | Agregados USD simulados con `finance.read`. |
| `conecta.report.review` | `delegationId`, `reportId`, `confirm: true` | Marca la revisión de un informe con `company.edit` y registra el comando idempotente. |

El endpoint del Worker `/internal/entity/business` acepta el contrato de adaptador REST de Núcleo. El cuerpo contiene `operation`, `space: conectaops`, `resource_id` e `inputs`. El puente autorizado envía `Authorization: Bearer` con `ENTITY_BUSINESS_TOKEN` y preserva el `Idempotency-Key` UUID. El Worker comprueba la identidad de organización confirmada por Core, pertenencia de la cuenta, permisos vigentes, alcance, vencimiento y revocación. La delegación se crea mediante `POST /api/premium/intelligence/delegate` y se retira con `revoke`. Su duración máxima es de una hora. Al confirmar una revisión también se comprueban los permisos durante la transacción.

El adaptador REST de la versión de Núcleo examinada no envía un encabezado Bearer propio. En el contrato operativo se requiere el puente de confianza, con origen controlado y token separado de las credenciales del publicador. Para conectar Cloudflare hacen falta el Core HTTPS, credenciales separadas y registro de las capacidades con sus esquemas y permisos en ese Core. Correo y WhatsApp dependen de sus canales y autorizaciones. Los informes ya se entregan en la bandeja de la aplicación.

## Evidencia

[Prueba dirigida](../cloudflare-dev/tests/premium-intelligence.test.mjs). Con datos aislados verifica la programación, aislamiento, persistencia, concurrencia, deduplicación, delegación, revisión e idempotencia. La [prueba de agentes](../cloudflare-dev/tests/premium-agents.test.mjs) verifica alta, herramientas autorizadas, aprobación humana, revocación y separación empresarial. La prueba opcional `PREMIUM_CORE_TEST=true` usa un adaptador HTTP local registrado en Entity Core y su integración de Núcleo. CI conserva la regresión exigida para publicar.

## Publicación validada

Cloudflare publicó el incremento de informes `bc67d9f` y la versión de agentes `f055eab`. Esta última aprobó 155 pruebas de backend y 11 suites existentes de navegador. Health confirmó `conecta-super-premium-agents-v1`, esquema 0071, D1/R2 y pagos deshabilitados. Desde Pages un operador de prueba consultó su contexto e informes, confirmó el límite de habilitación de Super Premium y comprobó el rechazo de herramientas sin credencial. Los recursos de la interfaz de Premium coincidieron con el build. [CI y publicación](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47709350909).

En Chromium a 390 y 1280 px, un titular verificado aislado programó y recibió un informe, vinculó un agente con credencial propia, confirmó su propuesta y revocó el acceso. Las pruebas dirigidas cubrieron los permisos financieros, acceso cruzado, lectura no autorizada, deduplicación, recuperación de D1 y revisión idempotente. El Core temporal invocó mediante Núcleo la lectura empresarial y la revisión confirmada. El agente conectado en el ensayo fue un cliente de prueba de las herramientas. La ejecución de un modelo concreto queda en el agente elegido por la empresa. La conexión de Núcleo remoto depende del origen HTTPS, el puente autenticado y las credenciales respectivas.
