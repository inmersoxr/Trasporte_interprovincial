# RutasEC · Conecta Ecuador

Alcance aprobado el 5 de diciembre. Base funcional 2018671 y referencia V2 bb729099. Conservar transporte, pruebas, datos y despliegues históricos. Workers, D1 y R2 son la infraestructura compartida.

| Bloque | Entrega y aceptación |
|---|---|
| 1. Territorio y alojamiento | Administración central de entidades sin propietario, relaciones, importación y publicación. Reclamación revisada y gestión por empresa. Baños con alojamiento reservable, recepción e itinerario. Dos sesiones compiten por la última habitación. |
| 2. Gastronomía, agencias y atractivos | Recursos, personal y permisos específicos por categoría. Mesas por turno, comandas, menús, tours por salida, guías, participantes y entradas. Venta directa y marketplace comparten inventario. |
| 3. Circuitos y paquetes | Itinerario personal del viajero, producto comercial de agencia y producto propio de RutasEC con autoría y responsabilidad diferenciadas. La unidad turística central selecciona proveedores, programa etapas, eventos y salidas, guarda costes pactados privados, calcula márgenes y publica precios y cupos. Confirmación conjunta de componentes con las garantías de cada inventario de origen. |
| 4. GAD, promoción y administración | Alcance territorial explícito para GAD, ficha y campañas identificadas, métricas agregadas, reputación tras el servicio e importación con vista previa y procedencia. La administración central puede incorporar cualquier ciudad ecuatoriana desde el primer bloque. |
| 5. Manta y validación integral | Replicar la operación en Manta y verificar persistencia, permisos, concurrencia, cancelación, QR y experiencia móvil y escritorio sin regresiones de transporte. |

El registro central separa identidad pública, afiliación comercial y titularidad administrativa. Las fichas de transporte pueden vincularse al ID de una operadora existente, conservando sus viajes y sus reglas de venta. Las fichas, relaciones y vigencia son datos estructurados. La administración empresarial se habilita tras revisar una reclamación y comprobar la autoridad sobre la organización que recibirá el acceso. Los perfiles ficticios utilizan alias y se identifican como demostración. La verificación documental real es un hito humano posterior. Los pagos permanecen simulados.

Validar por recorridos y reutilizar las regresiones existentes. Encadenar los bloques sin pausas de aprobación entre ellos y registrar las dependencias humanas o externas que queden abiertas.

## Primer incremento en pruebas

Migraciones 0054 y 0055. Directorio público en `/conecta/` y administración en `/conecta.html` del dominio administrativo. La administración puede importar un lote JSON de hasta 40 fichas como borradores, publicar, relacionar y resolver reclamaciones. El catálogo ficticio descargable está en `cloudflare-dev/admin/conecta-demo.json`. El titular verificado por la administración puede actualizar la ficha. Hay servicios e inventario por noches o turnos, reservas simuladas y agenda con entrada, salida y cancelación. Las pruebas locales usan base aislada.

Pendientes del primer bloque: poblar Baños en el entorno de demostración, validar UX en navegador y desplegar tras CI, integrar limpieza, roles de recepción, QR e itinerario unificado con transporte. Los siguientes bloques conservan el alcance aprobado, en particular la unidad turística propia, la gestión empresarial específica y los permisos territoriales de GAD.

Comprobación local: prueba dirigida del directorio, reclamación, última plaza, cancelación, recepción y tres pruebas de salud aprobadas. Chromium verificó creación y publicación central, enlace y ficha pública a 390 y 1280 píxeles. Capturas en `docs/evidence/conecta-directory`. Regresión completa y CI pendientes de resultado.
