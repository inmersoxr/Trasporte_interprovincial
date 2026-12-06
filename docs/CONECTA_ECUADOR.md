# RutasEC · Conecta Ecuador

Alcance aprobado el 5 de diciembre. Base funcional 2018671 y referencia V2 bb729099. Conservar transporte, pruebas, datos y despliegues históricos. Workers, D1 y R2 son la infraestructura compartida.

| Bloque | Entrega y aceptación |
|---|---|
| 1. Territorio y alojamiento | Administración central de entidades sin propietario, relaciones, importación y publicación. Reclamación revisada y gestión por empresa. Baños con alojamiento reservable, recepción e itinerario. Dos sesiones compiten por la última habitación. |
| 2. Gastronomía, agencias y atractivos | Recursos, personal y permisos específicos por categoría. Mesas por turno, comandas, menús, tours por salida, guías, participantes y entradas. Venta directa y marketplace comparten inventario. |
| 3. Circuitos y paquetes | Itinerario personal del viajero, producto comercial de agencia y producto propio de RutasEC con autoría y responsabilidad diferenciadas. La operadora turística de CONECTA usa el mismo espacio que las demás agencias para seleccionar proveedores, programa etapas, eventos y salidas, guarda costes pactados privados, calcula márgenes y publica precios y cupos. Confirmación conjunta de componentes con las garantías de cada inventario de origen. |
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

El itinerario personal pertenece al viajero. Los productos de agencia pertenecen a su empresa. Los circuitos propios de RutasEC se gestionan desde la cuenta de su operadora turística, con proveedores vinculados a fichas, etapas por fecha, costes pactados privados, márgenes, precios y cupos. La confirmación debe guardar la composición y el precio y reservar todos los componentes en conjunto. El modelo incluye circuitos territoriales y paquetes por evento.

La reanudación conserva las guardas del transporte 0058 y recupera 0056/0057 para roles de servicio y habitaciones. Los datos ficticios y pruebas usan entornos de desarrollo. La verificación real de titulares, el piloto físico y cualquier conciliación externa se registran por separado.

## Recursos empresariales e itinerario

La migración 0059 introduce mesas, platos de menú y guías asociados a fichas. Administración central y titulares pueden registrar recursos. El personal autorizado por actividad puede consultarlos. Las pruebas dirigidas verifican creación central, segregación por categoría, duplicados y acceso ajeno. Todavía faltan comandas, asignación operativa de mesas y guías, participantes y el circuito de paquetes.

El itinerario presenta reservas de Conecta, boletos y servicios privados personalizados confirmados en orden cronológico, consultando las API existentes con la sesión del viajero. Usa la primera página de cada fuente. Compilación y sintaxis comprobadas localmente; queda pendiente validar la navegación en navegador y publicar el incremento.

## Bloque 2 · Gastronomía, agencias y atractivos

Migración 0062 y paneles de ficha. El menú de un restaurante publicado es visible para el pasajero. La venta de mostrador y el marketplace reservan el mismo cupo de D1. Recepción vincula la reserva con una mesa y abre una comanda con cantidades, precios y descripciones guardados. Cocina, servicio y cierre avanzan por revisión. Una mesa admite una sola comanda activa y el cierre finaliza la reserva. La venta de mostrador queda en la agenda de la empresa.

Las agencias consultan salidas, cupos y participantes de sus reservas. Pueden asignar o cambiar guía con control de concurrencia y conflicto de horario. Las reservas de tours y atractivos emiten un pase QR de grupo. El operador autorizado lo valida una sola vez en la ficha correspondiente, dentro de las dos horas antes o después del inicio. La pantalla permite cámara con el lector reutilizado de transporte y código manual. Cámara física pendiente de aceptación.

Las comandas, sus vínculos de reserva, mesa y platos, sus estados y las asignaciones de guía con vigencia se publican en el espacio privado de Entity. El canal de venta y los nombres de participantes se mantienen en D1. El precio histórico de cada línea queda asociado a la comanda y se conserva fuera del grafo.

Verificación local con identidades, datos y pagos de prueba. La suite dirigida comprueba la carrera de último cupo, aislamiento, transición de comanda, venta directa, asignación y reemplazo de guía, rechazo de pase ajeno y validación única. D1 publica a Entity Core real y el grafo devuelve las relaciones operativas. Chromium comprueba la ficha y la comanda a 390 px. La configuración pública de Entity sigue separada del entorno temporal.
## Bloques 3–5 · Circuitos, promoción y replicación

- Itinerario privado y producto de agencia comparten el editor por etapas. Los paquetes propios se identifican por la titularidad de la agencia de CONECTA y se publican desde el mismo espacio empresarial que los de otras operadoras. La administración central registra esa procedencia. La agencia programa etapas y salidas, indica cupos y precio y conserva los convenios, costes y margen en su espacio privado.
- La confirmación guarda precio de venta, cantidad y referencias a boletos y reservas. D1 asigna todos los componentes juntos. Las reglas existentes de transporte conservan asientos, segmentos, QR y recibos simulados. La cancelación conjunta libera noches, turnos, asientos y cupos cuando los componentes admiten cancelación. Los boletos y reservas quedan en el itinerario del viajero y aparecen en las agendas de las empresas correspondientes.
- El directorio enlaza fotos, ubicación y servicios por ciudad. La portada enlaza los destinos piloto si sus fichas están publicadas. El mapa territorial usa las coordenadas publicadas y el comparador consulta precios y cupos vigentes. El planificador recomienda secuencias territoriales, incluidas etapas de la Amazonía desde Cuenca. Las etapas reservables dependen de las salidas y servicios publicados.
- Administración puede incorporar fichas con CSV o JSON, revisar duplicados, publicar, verificar reclamaciones y delegar un GAD a una organización. La cuenta de GAD propone campañas y consulta conteos agregados de su territorio. El viajero puede reseñar una reserva completada y la administración modera su publicación. Los negocios pueden publicar cupones con vencimiento y tope de usos. El descuento final se calcula y registra en la misma transacción que la reserva. El alta empresarial selecciona la actividad y conserva el borrador para publicación central.
- Migraciones 0063 y 0064. Entity Core recibe las relaciones entre paquete y venta y entre venta y reservas, además de los estados de campañas. Los itinerarios personales, convenios, márgenes e identidades de viajeros permanecen en D1.
- Pruebas con identidades y pagos simulados verificaron exclusión sobre el último cupo, idempotencia, cancelación conjunta, visibilidad entre cuentas, agenda de Manta, moderación y segregación territorial. El recorrido del navegador completó la compra sobre la API real en D1 a 390 px y registró capturas a 390 y 1280 px. Entity Core temporal devolvió las relaciones privadas del paquete. Los escenarios de prueba crean sus datos aislados; el catálogo de fichas ficticias está en `cloudflare-dev/admin/conecta-demo.json`.

Las fotografías reutilizan recursos de V2. Pailón del Diablo de Sebastian Reategui, CC0. Las fotos de hotel y restaurante son ilustraciones de Unsplash. [Créditos y fuentes de V2](https://github.com/inmersoxr/Trasporte_interprovincial/blob/bb729099fb69ec26122bd74f871a00edef41fb63/mockup-v2/dist/CREDITS.md).

El inventario y las operaciones están verificados en software con datos ficticios. La aceptación física de cámara y personal requiere el piloto. La publicación de contexto desde el Worker remoto requiere configurar un origen Entity accesible desde Cloudflare y credenciales independientes de publicación pública y operativa.

### Despliegue de desarrollo

El commit `8120c3e` pasó la regresión de CI y el despliegue de API, web y consola administrativa. Health informó `conecta-tourism-v1`, migración 0064, D1 y R2 operativos y pagos deshabilitados. La consulta pública del directorio, paquetes y campañas devolvió listas vacías. El recorrido con fichas, servicios y cupos de Baños y Manta sigue verificado con el catálogo sintético del entorno de pruebas. El Worker remoto requiere una instancia Entity alcanzable con sus credenciales para publicar el contexto de desarrollo. [GitHub Actions](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47603371727) · [Despliegue](https://rutasec-web-dev.drbrownlabs.workers.dev/conecta/).

### Catálogos piloto y cambio de fecha

El Worker de desarrollo activa explícitamente `CONECTA_DEMO_CATALOG`. Publica Baños y Manta con dos operadoras ficticias, vehículos y conductores, hoteles, cocinas, agencias, guías, atractivos, comercios y dos GAD de demostración. Los perfiles conservan nombres y fotografías ilustrativas. Las portadas de Casa Helechos y Casa Marea son generadas. Las otras fichas reutilizan recursos visuales de referencia con los créditos ya documentados. Las campañas de ambos GAD se muestran en la cabecera y enlazan sus fichas. Los recorridos Amazonas, Spondylus, Cascadas y Volcanes enlazan etapas de directorio.

El catálogo agrega un horizonte de 21 días y conserva las reservas y las modificaciones de fechas existentes. Los IDs de demostración son fijos. La carga no crea credenciales de usuario ni administración global. Desde la consola, un titular de administración ya autenticado puede habilitar gestión de esas empresas para su propia cuenta, con registro de auditoría. CONECTA Viajes y la agencia externa publican desde el espacio de una agencia.

En Mi itinerario, Cambiar fecha mueve una reserva turística individual confirmada dentro del mismo servicio. Conserva duración, precio, cupón y pase, y libera el inventario original solo si todo el nuevo intervalo admite la reserva. La revisión protege de cambios simultáneos. Los componentes de un paquete conservan el régimen de cancelación conjunta.

El proyecto independiente `conecta-rutasec-dev` usa Cloudflare Pages para la interfaz y una conexión de servicio a `rutasec-api-dev`. Conserva la sesión con el mismo origen mediante la API enlazada. El registro de piloto funciona con teléfono. OAuth en Pages requiere registrar la devolución de ese origen por separado. Entity Core conserva su infraestructura FastAPI y contextual independiente. Pages sirve la interfaz y enruta las llamadas a la API de CONECTA. El publicador de Entity requiere una URL HTTPS del servicio y sus credenciales públicas y operativas.

Validación dirigida con dos cuentas, repetición del cargador, flota y catálogo de ambos destinos, campañas, propiedad de fichas, reserva, choque por todas las habitaciones, reintento y traslado sin cambiar el identificador ni el importe.

Chromium a 390 px abrió la promoción de Baños, cargó la fotografía de Casa Helechos y confirmó un cambio de fecha desde el itinerario con una sesión firmada. Las dos pruebas de paquete piloto compraron y cancelaron los cinco componentes con D1. Entity Core temporal recibió siete fichas relacionadas con cada destino y confirmó el drenaje del buzón operativo.

### Pilotos disponibles en Pages

GitHub Actions publicó la interfaz dedicada y el Worker de desarrollo en el commit `e514978`. En la URL de Pages, 14 fichas relacionadas con los dos pilotos, dos campañas, transporte y paquetes devolvieron datos persistidos. Se verificaron la portada, el directorio, las dos imágenes y una sesión de piloto con reserva, cambio de fecha y cancelación. En esa URL también se compraron y cancelaron los paquetes de Baños y de Manta, cada uno con cinco componentes. Los pagos siguen simulados. [CONECTA](https://conecta-rutasec-dev.pages.dev/standard/) · [GitHub Actions](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47680272053).

La conexión remota de Entity está preparada mediante la variable de repositorio `ENTITY_BASE_URL` y los secretos `ENTITY_API_TOKEN` y `ENTITY_OPERATIONS_API_TOKEN` del entorno `cloudflare-development`. El job comprueba que Core esté listo sobre HTTPS antes de configurar el Worker y mantiene separadas sus dos credenciales. El Core que verificó estos pilotos funciona en loopback temporal. [Entorno del Core](https://github.com/drbrownlabs-afk/ENTITY_CORE/blob/main/docs/CONECTA-CI.md).
