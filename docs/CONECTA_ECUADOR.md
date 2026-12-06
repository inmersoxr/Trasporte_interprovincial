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


## Reanudación del desarrollo

El directorio nacional admite fichas sin afiliación y sin inventario. Baños y Manta son territorios de aceptación, con el mismo registro nacional. Las empresas reciben un espacio según su categoría con una identidad y un equipo compartidos. El alojamiento incorpora recepción, habitaciones y limpieza. Gastronomía añade mesas, menú y comandas. Las agencias gestionan salidas, guías y participantes. El personal recibe exclusivamente las capacidades de su actividad.

El itinerario personal pertenece al viajero. Los productos de agencia pertenecen a su empresa. Los circuitos propios de RutasEC se gestionan desde la administración central, con proveedores vinculados a fichas, etapas por fecha, costes pactados privados, márgenes, precios y cupos. La confirmación debe guardar la composición y el precio y reservar todos los componentes en conjunto. El modelo incluye circuitos territoriales y paquetes por evento.

La reanudación conserva las guardas del transporte 0058 y recupera 0056/0057 para roles de servicio y habitaciones. Los datos ficticios y pruebas usan entornos de desarrollo. La verificación real de titulares, el piloto físico y cualquier conciliación externa se registran por separado.

## Recursos empresariales e itinerario

La migración 0059 introduce mesas, platos de menú y guías asociados a fichas. Administración central y titulares pueden registrar recursos. El personal autorizado por actividad puede consultarlos. Las pruebas dirigidas verifican creación central, segregación por categoría, duplicados y acceso ajeno. Todavía faltan comandas, asignación operativa de mesas y guías, participantes y el circuito de paquetes.

El itinerario presenta reservas de Conecta, boletos y servicios privados personalizados confirmados en orden cronológico, consultando las API existentes con la sesión del viajero. Usa la primera página de cada fuente. Compilación y sintaxis comprobadas localmente; queda pendiente validar la navegación en navegador y publicar el incremento.

## Bloque 2 · Gastronomía, agencias y atractivos

Migración 0062 y paneles de ficha. El menú de un restaurante publicado es visible para el pasajero. La venta de mostrador y el marketplace reservan el mismo cupo de D1. Recepción vincula la reserva con una mesa y abre una comanda con cantidades, precios y descripciones guardados. Cocina, servicio y cierre avanzan por revisión. Una mesa admite una sola comanda activa y el cierre finaliza la reserva. La venta de mostrador queda en la agenda de la empresa.

Las agencias consultan salidas, cupos y participantes de sus reservas. Pueden asignar o cambiar guía con control de concurrencia y conflicto de horario. Las reservas de tours y atractivos emiten un pase QR de grupo. El operador autorizado lo valida una sola vez en la ficha correspondiente, dentro de las dos horas antes o después del inicio. La pantalla permite cámara con el lector reutilizado de transporte y código manual. Cámara física pendiente de aceptación.

Las comandas, sus vínculos de reserva, mesa y platos, sus estados y las asignaciones de guía con vigencia se publican en el espacio privado de Entity. El canal de venta y los nombres de participantes se mantienen en D1. El precio histórico de cada línea queda asociado a la comanda y se conserva fuera del grafo.

Verificación local con identidades, datos y pagos de prueba. La suite dirigida comprueba la carrera de último cupo, aislamiento, transición de comanda, venta directa, asignación y reemplazo de guía, rechazo de pase ajeno y validación única. D1 publica a Entity Core real y el grafo devuelve las relaciones operativas. Chromium comprueba la ficha y la comanda a 390 px. La configuración pública de Entity sigue separada del entorno temporal.
