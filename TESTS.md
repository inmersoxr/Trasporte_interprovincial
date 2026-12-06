# Registro de pruebas de RutasEC

Cada entrada incluye ID/tarea, entorno, método, resultado, evidencia, límites y commit. No confundir pruebas de CI/locales con vehículos, conductores o teléfonos físicos.

## Evidencia previa reutilizable
- Premium/identidad: Actions45309144150 SUCCESS,69 pruebas y seis recorridos Chromium; Workers/D1/R2schema0028. Ver snapshot2026-11-24-zz-enterprise-delivery.md.
- Acceso/ojito: Actions45319595023 SUCCESS,69 pruebas y seis recorridos, más navegador remoto360/390/1280. Snapshot2026-11-24-zzz-account-password-mail.md.
- Google preparado ded3bb70: Actions45322538944 verify/deploy SUCCESS. Pruebas locales de JWT/PKCE/callbacks/provisión y Alpha con desafío de correo pendiente; falta consentimiento real/credenciales.
- No declarar validados: cuatro vehículos reales, cuatro conductores, GPS físico simultáneo, piloto entre teléfonos, envío real de correo o Google real.

## Registro inicial de la tarea de Branding (histórico)
G-BRANDING: build local PASS; falta HTTP200 anónimo, navegación/legibilidad/capturas móvil y escritorio después de publicación.

## Política
Una compilación/captura por sí sola no valida funcionalidad. Registrar fallos y correcciones, concurrencia/aislamiento cuando corresponde, y dejar pendientes las pruebas físicas no ejecutadas. No sembrar datos falsos en catálogo público.

- 00.01: auditoría de lectura/contratos y evidencias existentes. Worker web/admin con proxy al mismo rutasec-api-dev; D1 rutasec-dev y R2 existentes; builds separados de Pages. No implica pruebas físicas nuevas.

- 00.02: auditoría de lectura/contratos y evidencias existentes. Matriz docs/ENTERPRISE_PILOT.md, docs/PREMIUM_AUDIT_IDENTITY.md y módulos standard/premium; diferencias nuevas registradas. No implica pruebas físicas nuevas.

- 00.03: auditoría de lectura/contratos y evidencias existentes. schema0028 remoto D1/R2true; 71 pruebas CI y seis navegadores; migraciones0001–0028 publicadas salvo0025 pospuesta. No implica pruebas físicas nuevas.

- 00.04: auditoría de lectura/contratos y evidencias existentes. Google y correo reales bloqueados; acceso piloto sin código pendiente; pruebas físicas no validadas; código funcional separado de aceptación real. No implica pruebas físicas nuevas.

- 00.05: Actions45330995683 SUCCESS; URLs about/privacy/terms HTTP200 anónimas; Chromium remoto390/1280 PASS; health schema0028/D1/R2true. No implica restauración nueva ni validación de teléfonos físicos.

- 00.06: Fuente ded3bb70; versiones Workers conocidas y D1 Time Travel metadata verificada en Actions45322538944; punto UTC2026-11-24T05:07:11Z; sin exportar/restaurar datos. No implica restauración nueva ni validación de teléfonos físicos.

## H1 en pruebas — 2026-11-24
- pilot-access.test.mjs: ruta real Worker, scrypt, cookie, registros teléfono/correo sin código, dueño de organización, Premium gratuito, idempotencia, contactos duplicados concurrentes, no privilegio global aun con correo preautorizado, sesión independiente, cambio de clave y revocación.
- pilot-local.e2e.mjs: registro móvil prioritario teléfono, creación de operadora, portal Premium real, segunda sesión sin cookies previas, recarga, cambio y logout; alternativa correo;360/390/1280 sin desbordamiento. PASS11.51s, capturas inspeccionadas.
- Fallos corregidos: alta de Premium duplicaba premium_tenants porque ya existe trigger0023: se reutiliza trigger. Primera entrada de operadora abría resumen sin exponer creación: ahora sin empresas abre Empresa automáticamente. Prueba de ruta503 se mantuvo y pasó tras corregir el backend; no se sustituyó por una ruta alternativa.
- Sin teléfonos/conductores/vehículos físicos;01.09 conserva validación humana pendiente.

## Cierre de entrega H1
Actions45333404724 SUCCESS:72/72 y siete flujos Chromium. H1 automatizado prueba dos contextos sin cookies compartidas, no dos teléfonos físicos. Remoto: health0029/flags de piloto true; UI360/390/1280 y contactos visibles, validación de contraseña conserva datos sin crear cuenta; login negativo401. Capturas inspeccionadas. Activos fuente coinciden; main/Pages intactos. Sin exportaciones de D1 ni alta de datos ficticios públicos.01.09 sigue bloqueada por prueba humana física; no certificar piloto integral.

- 01.01 VALIDADA: 3186c93c/Actions45333404724 SUCCESS;72tests y7navegadores. Registro sin correo/SMS en Worker real de prueba; frontend público muestra Crear cuenta y entrar sin código.

- 01.02 VALIDADA: Selector inicial Teléfono, prefijo editable+593, formato E164 normalizado en backend y rechazo de número sin código; Chromium360/390/1280 y captura remota inspeccionados.

- 01.03 VALIDADA: PILOT_REGISTRATION_ENABLED true en despliegue. Sin envío/código; contacto permanece no verificado. No concede admin global aun declarando correo preautorizado; rechazo fuera del host app y al apagar flag.

- 01.04 VALIDADA: scrypt reutilizado, cookies Secure/HttpOnly, sesiones hash7d, origen, rate limiting y revocación. Probe negativo en Cloudflare devuelve401 ejecutando comparación; sin cuenta creada ni secretos expuestos.

- 01.05 VALIDADA: Worker y Chromium: login en segundo contexto, recarga, cambio de contraseña revoca sesión anterior, logout revoca cookie; vía teléfono y correo preservada.

- 01.06 VALIDADA: Sin empresa, Operadores abre Empresa automáticamente; crear nombre persiste misma entidad vista desde segunda sesión. Reintento idempotente; ninguna empresa ficticia creada en remoto.

- 01.07 VALIDADA: Membresía owner al crear empresa; UI Administrador principal; API de otra empresa403, platformRole null y cero admin global por declaración de contacto sin verificar.

- 01.08 VALIDADA: PILOT_PREMIUM_ENABLED true; trial fee0 sin vencimiento configurado al crear organización propia, trigger0023 reutilizado. Premium/gestión habilitados en Worker y navegador; planes previos sin cambios; pagos reales desactivados.

- 01.09 BLOQUEADA: Dos contextos independientes y recarga PASS en CI; falta que participante entre con la misma cuenta desde dos teléfonos/conexiones reales y confirme la misma empresa. No sustituir esta evidencia con fixtures.

- 01.10 VALIDADA: 3186c93c/Actions45333404724 SUCCESS. schema0029 piloto/D1/R2true, flags true; activos coinciden, UI pública anónima móvil/escritorio PASS. Main/Pages intactos. Despliegue permite prueba física01.09, no cierra aún Fase01.

## Evidencias visuales persistentes
Capturas reales de integración, no teléfonos físicos: [móvil](docs/evidence/2026-11-24/h1-signup-mobile.png), [escritorio](docs/evidence/2026-11-24/h1-signup-desktop.png). Metodología y alcance en [README de evidencias](docs/evidence/2026-11-24/README.md). Estado actual por tarea en PROGRESS.md;01.09 BLOQUEADA hasta prueba humana.

## Circuito de presentación en pruebas
- Integración backend completa PASS: 7salidas reales en D1 local desde empresa nueva, sin fixtures de documentos. Reserva concurrente200/409, QR concurrente200/409, aislamiento entre2conductores, invitación usada/expirada/revocada y revocación de acceso, GPS/enlace público/fin. Última prueba6.17s.
- Regresión equipo/permisos4/4 PASS25.03s.
- Chromium: nueva empresa, vehículo, invitación→registro del conductor→aceptación, Hoy/Mi semana, publicación7salidas, compra con QR, decodificación jsQR desde vídeo, GPS emulado automático, pasajero y receptor sin cuenta y finalización. PASS27.72s. Capturas reales inspeccionadas.
- Fallos corregidos: pie fijo heredado tapaba Guardar vehículo; se hizo estático en /pilot/. Un módulo de recurrencia consultaba recursos administrativos al abrir el mapa del conductor y mostraba un error de permiso; ahora respeta rol. Finalizar con enlaces GPS activos devolvía409 por conteo de cambios del trigger; se utiliza UPDATE RETURNING sin debilitar el control de revisión.
- GPS/cámara emulados solo en pruebas, nunca coordenadas ficticias en aplicación o catálogo remoto. Reales/teléfonos físicos pendientes sin detener entrega por nueva instrucción.

## Circuito de presentación P0–P4 — 2026-11-24

Prioridad del propietario: publicar datos ingresados por él; cero empresas, vehículos, viajes o GPS precargados. Portal /pilot/ reutiliza cuentas, organización, flota/asignaciones/invitaciones, D1, reservas/QR, operaciones y GPS existentes. Menú administración Operación / Vehículos y equipo; conductor Hoy / Mi semana. Perfil/identidad enlaza al editor existente. Administración ve todos sus viajes con vehículo/conductor y mapa de unidades en curso, limitado a su empresa. Conductor no recibe equipo/invitaciones/finanzas ni viajes ajenos.

Por defecto Solo este viaje. Frecuencias optativas diaria/semanal/mensual con fecha final y vista previa explícita sin escrituras; publicar requiere confirmación. Cada instancia tiene inventario independiente. No se activó renovación automática. Migración0030 aditiva, conserva datos y documentación; elegibilidad de formación explícita sin falsificar revisión legal. No se incluyó S1/0025, Android ni pagos reales.

Pruebas dirigidas: siete casos de piloto/recurrencia PASS y Chromium con invitación/registro, vista previa, compra, lectura jsQR desde vídeo local, permisos de conductor, GPS emulado, observador anónimo y fin de enlace PASS. Se corrigieron errores administrativos mostrados al conductor y meta.changes de finalización afectado por trigger. Capturas1280/390 inspeccionadas. Mapa del navegador local usa tiles externos bloqueados; no demuestra cartografía/red/GPS físicos. Regresión y despliegue en verificación; actualizar con Actions/commits antes de cierre. Cámara, contactos, cuatro vehículos y teléfonos físicos siguen pendientes, sin bloquear entrega técnica.

### Congelación295bd0b2

Regresión aislada del árbol seleccionado para publicar (excluye S1/0025):74/74 PASS,249.39s; afectados9/9 PASS37.45s; navegador presentación1/1 PASS28.61s. Prueba adicional viaje único por defecto/reintento PASS7.91s sobre el mismo código aislado. Evidencias en docs/evidence/2026-11-24/presentation/: unit-74.txt, affected-9.txt, browser-circuit.txt, single-trip-local.txt y capturas de administrador1280, conductor semana390 y mapa390. Los tiles externos se bloquearon en el navegador local; petición anónima independiente a tile.openstreetmap.org HTTP200, sin sustituir una prueba del mapa durante conducción.

## Entrega publicada del circuito — 2026-11-24T06:37Z

Fuente295bd0b26cbe8f3782ca4a1f2e2a16da8e3df87f. Actions45340992233 verify/deploy SUCCESS:74pruebas y8recorridos navegador. Migración0030 aplicada en D1 existente; health pilot-circuit-v1, D1/R2true, pagosdisabled. Versiones API2ceaf44e-6f94-4e5c-b185-3b874f4b5f47, web29ecaf5c-9a04-4023-a20e-1ab6ef583d96 y admina9fbc7f1-6163-4f63-8d9a-de6110b2c600. Recuperación nativa D1 comprobada mediante metadata, sin exportación/restauración ni borrado.

URL de operación: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ . Marketplace: https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Navegador público390/1280 PASS: acceso piloto redirige a cuenta, registro sin código visible, sin desbordamiento ni erroresJS. Assets pilot/join/GPS/permisos coinciden byte a byte con fuente; dashboard anónimo401. Google y correo reales siguenfalse; teléfono/correo+contraseña del piloto no dependen de esos proveedores. No es login mediante WhatsApp.

Main permanece0e8934886b30ec9eec8db5a26886ba4bafcd6b4a y Pages HTTP200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f intactos. No se sembraron datos/GPS/cuentas en público. Pruebas reales con cuatro vehículos/conductores/cámaras y teléfonos independientes siguen EN PRUEBAS; fixtureGPS/cámara de CI no las valida. Mantener aplicación visible para GPS web. El plan171tareas continúa: no se declaran completadas todas las fases ni seguridad comercial. Evidencias y capturas: docs/evidence/2026-11-24/presentation/.

## S0 — Circuito simple solicitado después de la entrega anterior

Nuevas pruebas: vehículo sin placa/conductor → publicación200; guardias de empresas fuera del piloto siguen exigiendo documentación. Cambios de UI prueban el formulario del demo sin invitar ni registrar conductores, compra desde otra sesión, lector jsQR con vídeo de fixture, GPS emulado del operador y cierre de enlaces. Mantener pruebas físicas pendientes. Primer fallo de navegador fue navegación de la sesión observadora antes de finalizar login; corregido esperando sesión antes de abrir el panel.

S0 local:5/5 pruebas dirigidas PASS18.19s; recorrido simplificado de interfaz PASS23.66s, con cero membresías de conductor y cero invitaciones. Publicación incluye vehículo sin placa/asignación, compra desde otro contexto, QR leído desde píxeles de vídeo, GPS emulado del operador, consulta del pasajero/receptor anónimo y fin del enlace. Captura del formulario móvil inspeccionada: mismos campos/clases del demo y menú inferior; empresa única no muestra selector innecesario. Código45ed4b3d1ffa768de1eca995cb58cd7216560e10; despliegue en curso.

## S0 publicado y comprobado — 2026-11-24T10:15Z

Fuente45ed4b3d1ffa768de1eca995cb58cd7216560e10, Actions45372210818 verify/deploy SUCCESS.74 pruebas y8recorridos navegador PASS, incluido empresa→formulario del demo→vehículo/capacidad sin conductor/invitación/placa→publicación→compra independiente→QR→escaneo del operador→inicio/GPS→seguimiento público→finalización. Prueba local específica PASS23.66s; no se crearon datos de prueba en público.

/pilot/ confirmado públicamente con schema0031_simple_pilot, revision simple-pilot-v1, D1/R2true, pagosdisabled. Activos app/CSS/template/GPS coinciden byte a byte con el árbol probado. Chromium anónimo390/1280 confirma entrada/registro sin errores ni desbordamiento; dashboard401 sin sesión. Los fallos iniciales de acceso desde runner se debieron al proxy/CA del entorno; se configuró el proxy en el navegador de verificación, sin modificar TLS de la aplicación.

API3f8456a1-ac3a-45f6-84d9-209e9fe2bffb; web682d6e21-63d1-4bc6-ab90-0ff5f3370604; admina910e256-68d9-4787-9976-4ace29837ea3. Migración0031 aplicada sin borrar datos; D1 Time Travel metadata comprobada sin exportar/restaurar. Main0e8934886b30ec9eec8db5a26886ba4bafcd6b4a y PagesHTTP200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f intactos. No se desplegó el trabajo descartado de invitaciones.

S0-UI/API/despliegue VALIDADA en entorno de desarrollo; S0-FISICO PENDIENTE con teléfonos/cámara/GPS reales. Geolocalización/vídeo emulados no acreditan sensores físicos ni conducción. La aplicación transmite ubicaciones del dispositivo y no inventa posiciones; mantener el navegador visible. Cuenta normal existente conserva permisos; no se requiere crear conductores ni nuevos roles. Pagos simulados, sin cobros.

URL: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ . Menú inferior Mis viajes / Crear viaje / Mi empresa. Marketplace: https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Guía: docs/PRESENTATION_PILOT.md. Evidencias: docs/evidence/2026-11-24/simple/. Plan completo sigue vigente, fuera de este circuito no se dan por cerradas las fases.

## R1 — Módulos, responsables y cuatro ubicaciones

Prueba trip-staff: cuatro empleados/unidades/salidas, snapshot, reintento, responsable ajeno403, conflicto horario409 y rollback sin salida parcial; cuatro GPS y permisos, pasajero legítimo puede ver su viaje sin datos laborales privados. Métodos crédito/débito/transferencia persistidos como metadata; rechaza método inválido; no se almacenan campos bancarios ficticios.

Navegador operator-workspace: listas creadas por UI, Standard/Premium, publicación vinculada, enlace de salida anónimo, cuatro sesiones con geolocalización emulada, selección de cuatro unidades, WhatsApp/nativo con activación de usuario, panel conservado tras8.5s de polling, cierre deja tres unidades y expira enlace. PASS62.71s en iteración anterior; validando reubicación de accesos arriba→Empresa y eliminación de tarjetas duplicadas del mapa. Checkout de pasajero extendido: tres formularios ficticios del demo y boleto con Transferencia bancaria, compra/QR/cámara/embarque/inicio/fin PASS23.63s.

Fallos corregidos: iconos CSS contaminaban nombre accesible del botón Vehículos; se usan spans aria-hidden. Navegación de prueba esperaba GPS antes de cargar el documento; espera ahora URL/DOM. Consulta de reembolso contaba nuevo evento metadata como segundo reembolso; se verifica exactamente un evento simulated_refund. El pasajero comprador tiene acceso legítimo al GPS de su viaje; prueba de aislamiento utiliza un viaje ajeno no comprado. No se relajaron permisos para pasar pruebas.

R1 navegación: prueba de cuenta descubrió que el organizador legado volvía a mover Mi cuenta al área superior tras consultar sesión. Corregido en navigation.mjs para conservarlo en Mis viajes/Cuenta. Notificaciones conserva sus endpoints y eventos, pero la entrada Avisos se reubica y renombra Notificaciones de mis viajes, sin acceso principal arriba. Los iconos y chevrones decorativos usan aria-hidden; no forman parte del nombre accesible.

## R1 publicado — 2026-11-24T12:33Z

Fuentea72479aab0c35ea657bae9d27ea359c9d26fa9e0; Actions45393517383 verify/deploy SUCCESS,75 pruebas y9recorridos navegador. Incluye creación de cuatro vehículos y cuatro fichas laborales desde UI, vínculo persona/unidad/salida persistente y aislado, cuatro sesiones GPS emuladas independientes, próxima salida sin punto falso, selección/mapa global, boleto/QR/embarque, tres métodos de pago ficticios, WhatsApp/nativo con activación de usuario y enlace que sobrevive al polling. Cerrar uno de cuatro viajes deja3 y revoca su seguimiento público.

Interfaz publicada: Standard/Premium con menú inferior adaptado. Standard: Viajes, Crear viaje, Vehículos, Reservas, Empresa. Premium: En vivo, Vehículos, Empleados, Gestión, Empresa. Vista de pasajero y Mi cuenta se reubicaron en Empresa; en pasajero cuenta/notificaciones están dentro de Mis viajes y en consola Standard de gestión, Más→Cuenta. Se eliminó el destino principal Avisos, no el servicio de notificaciones. Se conserva la interfaz actual y se reutilizan los campos de pago ficticios y las funciones del demo, sin sus listas/personas/ubicaciones de muestra.

Migración0032 aditiva: standard_departure_staff liga empleado y salida, guarda nombre al asignar, valida empresa/persona activa y rechaza solapamientos en SQL. Alta de salida, bloqueo horario del vehículo y vínculo se confirma atómicamente en el comando existente; persona no necesita una cuenta y no obtiene permisos por figurar en el viaje. Los campos bancarios ficticios nunca entran en el payload; solo enum de método queda en payment_events. La prueba de reembolso verifica un único evento simulated_refund, separado de metadata.

Health remoto operator-workspace-v1/schema0032_trip_responsible, D1/R2true, paymentsdisabled. WorkerAPIa8e6f008-bbc6-4a50-8a2a-419d5911a0af, web6980630f-2345-4263-ba5e-80d335d57e1c, admin50b1c75e-d0a9-4360-9d56-ccf8f4cc4dc7. Activos index/app/CSS/share/payment/notifications/navigation/GPS coinciden con fuente final. Chromium anónimo390/1280 PASS, dashboard401 sin sesión; ninguna cuenta o viaje ficticio creado en público. Recuperación D1 nativa verificada por metadata, sin exportar/restaurar ni borrar datos. Main0e8934886b30ec9eec8db5a26886ba4bafcd6b4a y PagesHTTP200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f intactos.

R1-UI/DATOS/COMPRA/GPS-software/DEPLOY VALIDADA en desarrollo. R1-FISICO PENDIENTE: cámara/GPS real, cuatro vehículos y teléfonos participantes. No se certifican conducción, producción ni contabilidad fiscal. SRI real permanece bloqueado por certificado/configuración/adaptador externo; sus datos/comprobantes de prueba sí funcionan. Pagos bancarios reales continúan desactivados. S1/0025 pospuesta.

Guía e inventario: docs/OPERATOR_WORKSPACE.md. Evidencias: docs/evidence/2026-11-24/workspace/. URL https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ ; pasajero https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Mantener plan171tareas, sin reiniciar ni marcar todas las fases como terminadas por esta entrega.

## R2 — publicación desde Premium

El recorrido operator-workspace se amplía: la cuarta de cuatro salidas se publica desde Premium, se comprueba permanencia de modalidad, aparición en próximas salidas y posterior inicio/GPS. Se comprueba ancho360/390 del menú de seis acciones. Despliegue pendiente de cerrar tras Actions y activos públicos.

## R3 — fichas de vehículos/conductores y boleto inmediato (2026-11-24)

EN PRUEBAS de entrega. Vehículos/Conductores en pestañas bajo Vehículos, alta y edición en diálogo, placa/marca/modelo/tipo/plazas y datos adicionales; cédula/licencia/teléfono/foto y vínculo laboral opcional. Reutiliza standard_drivers/documentos R2; configuración habitual en vehículo y snapshot driver por salida. Datos y fotografías privados, sin crear cuentas ni permisos. Crear viaje en ambas modalidades; recuperar conductor habitual y permitir cambio por salida. Migración0033 aditiva, sin borrado ni0025. Conflictos de conductor simultáneo en SQL, revisión optimista, aislamiento de empresa.

Compra: bloqueo de doble envío, abrir boleto específico usando respuesta confirmada del POST y URL recuperable, sin depender de GET del historial; aplicar a compartido y privado. No emitir boletos ficticios ni confirmar localmente sin backend. Pagos de crédito/débito/transferencia siguen simulados.

Evidencia local ya ejecutada: driver-resources API PASS; navegador cuatro vehículos/conductores/fotos/asignaciones/publicaciones/GPS PASS73s; presentación con lectura de historial503 forzada PASS29s. Ampliación tres compras por método confirmó boletos y avanzó al embarque; detectó inestabilidad del enlace de seguimiento, ajustado selector al primer enlace. Suite previa73/75: se corrigió alias SQL en perfil y fixture de identidades repetidas. No iniciar otra auditoría general por instrucción del usuario; workflow de publicación conserva checks existentes. Pruebas físicas de cámara/GPS y cuatro vehículos siguen pendientes. Completar evidencia Actions y remoto antes de declarar desplegado.

R3 entrega: Actions45400666550 SUCCESS,76pruebas+9recorridos. Compra con crédito/débito/transferencia, boleto inmediato aun si GET historial falla, QR/embarque/GPS entre sesiones. Cuatro fichas de conductor/fotos/vehículos/asignaciones y conflictos/revisiones/aislamiento PASS. Publicación HTTP/sourcehealth y Pages comprobados sin insertar datos públicos. GROUND-1 inspección de esquema/contratos VALIDADA; fases2–8 pendientes.

## GROUND — implementación y validación por fases (2026-11-24)

| Fase | Estado software | Evidencia |
|---|---|---|
| 1 | VALIDADA | Inventario docs/GROUND_TRANSPORT.md; commit2a68a941f5af267d657eba410016d376c0120d6d |
| 2 | VALIDADA | Alta7tipos, autorización/tipoempresa independientes, máximo configurado100; API y selector UI |
| 3 | VALIDADA | Uno/dos pisos, filas/columnas/pasillos/ventana, bloqueos, snapshotinmutable de salida; compra asiento70 |
| 4 | VALIDADA | Terminales/paradas/tarifa acumulada/autorización/frecuencia; UI publica y busca tramo Azogues–Guayaquil; SQL disjuntos/concurrencia; recurrencia recupera conductor |
| 5 | VALIDADA | Filtros vehículo/transporte/modalidad, disponibilidad por tramo, mapa asientos/QR y persistencia tras recarga |
| 6 | VALIDADA | Ventanilla comparte command/inventario; carrera web/oficina200+409; UI emite QR/imprime sin perder el boleto |
| 7 | VALIDADA | Integración automatizada4/12/20/50/70, conductor/vehículo/salida, QR doble uso409, cinco GPS/Premium y dos salidas recurrentes |
| 8 | EN PRUEBAS | Regresión, evidencias y despliegue efectivo pendientes de cierre; no confundir con build |

Validación anterior es software en D1/R2/Chromium aislados, con GPS/cámara emulados. Validación física con cooperativas/conductores/vehículos y sensores reales permanece PENDIENTE. No hay pagos reales ni certificación comercial.

Migraciones0034–0037 compatibles: clasificación canónica sin reconstruir vehicles ni cambiar IDs; configuraciónmáximo; layouts por vehículo/salida; paradas y snapshots; rangos de inventario y exclusión SQL de solapamientos reemplazan el índice único antiguo sin borrar claims; conductor habitual/override por salida también en recurrentes. Reservas antiguas representan trayecto completo0–1000 y conservan IDs, QR, estado y pagos. Compra100plazas se agrupa con json_each en dos INSERT, evitando200consultas por solicitud.

Atlas WebP generado específicamente para categorías de selección, siete referencias genéricas, no fotografías reales de las unidades. Solo assets de Cloudflare; Pages intacto. Campos bancarios siguen ficticios. Se reutilizan entidades, GPS, Premium, roles, cuentas, R2 y venta directa. No desarrollar Premium Inteligente ni Android.

Errores encontrados/corregidos: prueba antigua esperaba rechazo99pasajeros, actualizada a101; ventanilla no seleccionaba automáticamente la única salida y el bloqueo busy impedía abrir el boleto confirmado, corregidos. Pruebas de interfaz en390/1280, selector, publicación con parada, compra asiento70 y ventanilla PASS16s. Evidencias docs/evidence/2026-11-24/ground/. S1/0025 sigue pospuesta.

## GROUND publicado y comprobado — 2026-11-24T16:34Z

Fuente6546da5c67a7120dbe657ee878b405b02dd1af2e; Actions45437345514 verify/deploy SUCCESS.81pruebas+10recorridos navegador. Migraciones0034/0035/0036/0037 aplicadas en D1 existente, sin borrado, duplicación de infraestructura ni0025. API687d3d73-501d-4613-95e3-2a1e44ed8733; web8d6b5142-7ef5-479a-9390-67b352ee4bb6; admin22187e44-f24e-4fdf-8778-d649c8f249c7. Recuperación nativa D1 comprobada por metadata, sin exportar/restaurar datos.

HTTP200 y coincidencia byte a byte de resources/route-editor/vehicle-picker/seat-map/transport/reservations/business/atlasWebP. Healthground-transport-v1/schema0037_ground_operations/D1R2true/pagosdisabled. Main0e8934886b30ec9eec8db5a26886ba4bafcd6b4a intacta; PagesHTTP200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f intacto. No se crearon personas, viajes ni GPS ficticios en público.

GROUND-8-DEPLOY VALIDADA. Fase8 global EN PRUEBAS: GROUND-8-FISICO PENDIENTE con vehículos/teléfonos/cámara/GPS reales. Las fases2–7 están verificadas como software sobre fixtures aislados; no certifican conducción ni seguridad comercial. GPS web necesita navegador visible; pagos bancarios reales y Premium Inteligente/Android continúan desactivados. Google/correo real/SRI conservan sus bloqueos externos previos, sin frenar el acceso de piloto existente.

URL: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ ; pasajero https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Crear vehículo muestra7imágenes genéricas de referencia; unidad y fotos propias se conservan aparte. Nuevo máximo100 se configura en standard_transport_settings, con controles SQL/API. Evidencias de publicación/verificación y capturas en docs/evidence/2026-11-24/ground/. Fuente válida es la rama activa y commit indicado; el trabajo S1 local anterior está diferido y no se publica con esta entrega.

## UX-01 — recuperación de claridad y reanudación del plan completo

Usuario informa piloto presentado; rechaza UX vigente. Plan171tareas/fases00–13 y ampliaciónGROUND permanecen vigentes, no se dan por terminados. La aceptación de interfaz no se deduce de81tests funcionales.

02.01 AUDITADA: demo público consultado en navegador de solo lectura, sin POST, y comparado con operadora real mediante fixtures locales. Problemas: seis destinos Premium, directorio empresarial plano, doble selector de responsable, reconfiguración de vehículo ya guardado, pérdida de contexto por polling/navegación sin URL.

UX-01 EN PRUEBAS: menú móvil de cinco destinos, rail de escritorio; Crear viaje agrupa recorrido, vehículo/equipo y tarifa/embarque; recuperar unidad/plazas/conductor y ocultar reconfiguración/selector duplicado; responsable adicional solo con empleados disponibles; gestión agrupada por operación, equipo/flota y clientes/finanzas dentro de Empresa. Ningún módulo se elimina. Filtros de estado y métricas reales; enlaces con contexto e historial; no reconstruir pantallas cuando los datos no cambian; conservar mensaje de guardado. Formularios/cámara/pago/QR/GPS/backend existentes reutilizados. Sin migraciones ni cambios de permisos.

Pruebas locales: presentación PASS26s, operadora cuatro unidades/conductores/salidas/GPS PASS66s, bus dos pisos/tramos/ventanilla y navegación recarga PASS15s; capturas móvil390 y escritorio1280 revisadas. Se corrigió un borrado accidental de enlaces de Empresa al incrustar el directorio. No declarar despliegue hasta Actions y comprobación remota.

Fase02 global EN DESARROLLO: continuar coherencia entre consola principal, administración empresarial, identidad y pasajero; accesibilidad/errores y navegación por rol. Fases04–09 todavía tienen trabajo real: roles empresariales múltiples y alcance, propietarios, asignaciones temporales, generación multivehículo y calendario completo. No marcar esos módulos como completos por añadir accesos. Google/correo/SRI reales mantienen dependencia externa previa; pruebas físicas siguen pendientes.

## UX-02 — contexto empresarial compartido

EN PRUEBAS de publicación. Administración empresarial e identidad recuperan el mismo marco visual de operadora: logo/contexto, jerarquía de títulos, navegación inferior móvil/lateral escritorio, acciones contextuales y listas sin cuadrículas de funcionalidades. Tema de empresa y colores de seguridad se conservan. Regreso empresarial lleva a Empresa; iconos SVG reutilizados por consola y empresa con aria-hidden, sin alterar nombres accesibles. Formularios, borradores, clientes, cobros de prueba, nómina y mantenimiento existentes reutilizados. Sin cambios de base, API o permisos.

Pruebas: enterprise-localPASS10s en360/390/1280 y identity-localPASS9s con borrador/publicación/recorte. Se corrigió CSS pseudocontent que alteraba nombres accesibles. UX-01 continúa en Actions45505096489; completar ambos despliegues/evidencias antes de declarar publicado. Fase02 global no se cierra por estos hitos: resta consolidar navegación entre todas las superficies/roles y revisión de pasajero. Todo el plan permanece abierto según cada criterio, no limitarlo al piloto.

## UX-01/UX-02 publicados — 2026-11-24T23:05Z

UX-01 fuente4f5bbe77c8b520063798dfb814933ea759ec8045/Actions45505096489 verify/deploy SUCCESS. UX-02 fuente986224b08fbee3b2a06be15fb05b4ed761dc506d/Actions45505867765 verify/deploy SUCCESS. Cada entrega conserva81pruebas y10recorridos navegador. Sin migraciones, cambios de permisos, cobros ni modificación de datos del demo.

API7b5a8e5e-22e5-432b-91cf-5ddf54e76449; webc168e2e2-bfff-4515-a20a-7d1a17c8bd92; admin5f20b899-c00b-4a7c-a326-a6b131ab5d57. Verificación remota200/coincidencia fuente de app/CSS/template de operadora, marco empresarial/iconosSVG y businessapp. Health0037/D1R2true/pagosdisabled. Pages200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f permanece intacto.

UX-01 yUX-02 VALIDADA en su alcance de operadora/empresa, con interacciones y capturas390/1280, rutas de publicación/compra/QR/embarque/GPS, financiero, nómina, mantenimiento e identidad. Evidencias: docs/evidence/2026-11-24/ux/. No se crearon registros de prueba en la plataforma pública ni se acreditan sensores físicos.

Fase02 global EN DESARROLLO: siguiente02.02C coherencia de pasajero/sesión/retorno y02.07 validación transversal de accesibilidad/roles. Luego seguir fase03/04 y dependencias de PLAN, reutilizando identidad y APIs existentes. Roles granulares/múltiples, propietarios, asignaciones temporales, programación multivehículo y calendario completo siguen pendientes; consultar FULL_PLAN_EXECUTION.md. No cerrar todo el plan ni presentar estos accesos como funciones ya completadas. Fuente válida es rama activa/commit986224b; root local conserva trabajo S1 diferido no publicable.

URL principal https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ . Menú inferior móvil y rail escritorio, creación agrupada y recuperación de vehículo, sin duplicar datos ni módulos.

## UX-03 — tarea02.02C pasajero y retorno

EN PRUEBAS de publicación. Reserva agrupada en asientos/datos/pago, selección explícita de piso en vehículos de dos pisos conservando asientos de ambos pisos, estado de asiento actualizado durante polling, boleto con jerarquía legible. Botones de piso son typebutton y no confirman compras; selección/pago/inventario/QR siguen siendo los existentes. Cuenta de operadora incluye returnTo con empresa/modalidad/destino, validado por return-path existente.

Presentación/QR/cámara/GPSPASS24s; bus70/tramos/compra y ventanilla verificados tras seleccionar Piso2 en ambos canales. Sin migraciones, cambios de API, permisos ni cobros reales. Continuar fase02 transversal y validación de identidad existente, luego fase04autorización/equipo; no presentar roles avanzados o propietarios como implementados.


## UX-03 publicada / UX-04 en validación

UX-03 (02.02C) VALIDADA en su alcance: fuente a87c850060cc0887c979a1e59577008a76ca490a, Actions45507871842 verify y deploy SUCCESS (81 pruebas y10 recorridos navegador). Publicación comprobada en cinco recursos de reserva/pago/asientos, D1/R2 activos, esquema0037, pagosdisabled. Pages conserva hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f. Evidencia remota en docs/evidence/2026-11-24/ux/publication-checkout.json.

UX-04 (02.07 parcial) EN PRUEBAS: acceso empresarial sin sesión conserva retorno al login; conductor entra en jornada sin exponer navegación administrativa; Hoy/Mi semana mantiene URL al recargar; periodo y vacío se describen correctamente. Durante guardado empresarial se desactiva la siguiente acción principal hasta terminar la actualización, evitando un clic sin respuesta. Los errores posteriores al cierre del diálogo aparecen en el estado de pantalla. Reutiliza autenticación y permisos existentes; NO implementa aún los ocho roles/multirrol del plan.

Pruebas nuevas locales: invitación de conductor aceptada por cuenta nueva con una de cuatro unidades; solo una salida visible y dos destinos, retorno desde enlace empresarial; teclado en selección de piso no envía reserva; selección se conserva entre pisos; fallo503 al guardar vehículo conserva datos y permite reintento. Prueba inicial de creación rápida de cuatro empleados falló esperandoPersona3; otras ejecuciones pasaron. Se añade diagnóstico y se corrige ventana de interacción mientras refresh sigue en curso; confirmar regresión completa antes de publicar. Sensores físicos y matriz avanzada siguen pendientes.


## UX-05 — boleto y navegación de pasajero

EN PRUEBAS de publicación. El boleto/QR ocupa el primer plano; cuenta queda debajo y opciones de instalación/notificaciones se agrupan en un desplegable. No se elimina ninguna función. Navegación marca un único destino activo al abrir Mis viajes; botones conservan tipografía/contraste del sistema. Regresión local AlphaPASS55s y bus70/tramos/ventanilla/QRPASS20s; comprobaciones de teclado entre pisos, fallo503/reintento, una pestaña activa y opciones accesibles mediante desplegable. Captura real móvil revisada.

UX-04 fuente d2b6ab6c7939916a9d11d560839e2305beb08125: workspacePASS69s, enterprisePASS10s e identidadPASS10s locales; CI45510823523 superó81pruebas pero falló por selector parcial de Mis viajes que también encontraba Notificaciones de mis viajes. Se corrige el selector a exact:true sin omitir ninguna comprobación. No declarar deployUX04 aprobado por esa ejecución. UX05 incluye corrección y debe superar flujo completo y publicación efectiva. Sin migraciones ni cambios de datos o permisos.


## Cierre de publicación UX-01–UX-05 — 2026-11-24

Hitos UX-01/02/03/04/05 VALIDADOS en su alcance de software y despliegue. Última fuente d980e47f2f2414d72e55649806a726ea3b5bb491; Actions45511383734 verify SUCCESS y deploy SUCCESS, 81 pruebas +10 recorridos navegador, incluida corrección de selector ambiguo. Actions45511395836 valida la misma fuente con deploy omitido; la evidencia de publicación es45511383734.

API a535d08f-f655-498e-91ec-7bce0bad7f43; web b03538e4-bf06-4ea0-95c8-4d7c09833f73; admin3cfe7299-660d-4467-9e91-86886e4afdfe. Siete archivos servidos200 e idénticos a fuente. Health0037_ground_operations/D1R2true/paymentsdisabled. No migraciones nuevas. Main0e8934886b30ec9eec8db5a26886ba4bafcd6b4a y Pages hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f permanecen intactos.

Reutilizado: backend/autenticación/permisos actuales, identidad R2/publicación, reservas/inventario/QR, módulos empresariales y GPS. Implementado: navegación inferior/rail de escritorio, directorio contextual de módulos, creación en tres secciones y recursos recuperados, selección de pisos por teclado sin enviar compra, boleto primero/opciones agrupadas, retorno de sesión, jornada y semana persistente del conductor, bloqueo visible durante guardado y conservación ante fallo503.

Evidencias en docs/evidence/2026-11-24/ux/ (creación390, viajes1280, mantenimiento1280, ticket390 y JSON de publicación). Pruebas locales de interacción y capturas revisadas; geolocalización/cámara emuladas no acreditan sensores físicos. No se insertaron cuentas/viajes sintéticos en remoto.

Continuidad: plan171tareas yGROUND vigentes. Fase02 global EN DESARROLLO/02.07 EN PRUEBAS, no confundir estos hitos con cierre de todas las superficies o de todo el plan. Fase03 registra evidencia de identidad existente como AUDITADA para reutilizarla. Después continuar Equipo/roles con autorización granular y alcance en backend; propietarios, asignaciones temporales, programación multivehículo/ida-retorno y calendario completo siguen abiertos. Ver FULL_PLAN_EXECUTION.md. No mapear nuevos roles a administrador ni cerrar tareas con enlaces.

URL de operadora https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ ; pasajeros https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Fuente remota de rama activa prevalece sobre diffs locales antiguos/S1 diferidos: no publicar0025 ni mezclar ese trabajo.


## 2026-11-25 — continuidad sin pausa / 04.01 base de permisos

El usuario ordena continuar hasta terminar. Checkout limpio de rama activa en /workspace/rutasec-active, base a33e199; no mezclar diffs S1/0025 del checkout histórico. Se conserva plan171tareas y evidencia física pendiente.

04.01 EN DESARROLLO: se reutilizan memberships, cuentas, sesiones y empresas. Migración aditiva0038 incorpora catálogo de funciones, concesiones explícitas múltiples, revisión de membresía y alcance vehicular. No modifica cuentas ni permisos existentes. Nuevos roles usarán un ancla heredada de mínimo privilegio (driver), nunca admin; las concesiones explícitas sustituyen el rol heredado en la resolución de capacidades. No activar escrituras/invitaciones de roles nuevos antes de completar guardas de todos los endpoints y SQL de operación. Owner protegido siempre conserva autoridad; roles heredados conservan su comportamiento hasta modificación autorizada.

Contrato GET/api/team/access autentica y devuelve roles/capacidades/revisión de la empresa solicitada. Prueba Worker real local PASS: propietario conservado, cuenta ajena403, anónimo401, POST405, finanzas explícito sin operación de viajes, alcance vehicular ajeno rechazado en SQL y revocación que elimina concesiones. Sin UI nueva ni despliegue todavía; continuar integración de guardas antes de exponer los roles.


## 04.03–04.10 — permisos operativos y empresariales (backend en pruebas)

Integradas capacidades en publicación, cambios, manifiestos, reservas, ventas, finanzas, nómina, mantenimiento y GPS. Scopes0039 aplican lectura por recurso y operación por salida; el conductor vinculado a la salida tiene prioridad sobre la asignación habitual del vehículo. Un permiso de lectura de flota combinado con conductor NO concede conducción de todas las unidades ni manifiestos ajenos. Base memberships heredada conservada como ancla mínima; sin nuevas invitaciones/roles expuestos aún.

Pruebas Worker locales: regresión5/5 (empresa, acceso operativo, embarque yGPS), contrato de acceso y nuevo recorrido de roles PASS. Agente de ventas vende con inventario real/pago simulado pero no accede a nómina ni opera viajes; contabilidad maneja finanzas/personas laborales, no inicia viajes ni veGPS; flota obtiene datos básicos de empleados sin remuneraciones; conductor por salida recibe manifiesto y opera aunque otro sea habitual. Revocación retira acceso inmediatamente. SQL de GPS y asignación verifica permisos en transacción. Prueba inicial usó una ruta sin puntos de embarque y una venta sin teléfono: se corrigieron los fixtures; no se relajaron validaciones.

Pendiente del mismo hito: Equipo y accesos con invitaciones/edición/revocación, selección de recursos y navegación según capacidades, pruebas navegador y despliegue. No marcar fase04 completa sin esas pruebas. Baseline82/82 anterior PASS; ejecutar batería integrada nuevamente tras completar el hito.


## 04.11–04.18 — equipo: backend implementado, interfaz en desarrollo

0040 amplía las invitaciones existentes (premium_invites), sin otro sistema de cuentas. Invitaciones con varias funciones, ficha de conductor opcional, asignación vehicular y alcance de propietario; expiración, revocación, aceptación de cuenta nueva/existente y combinación aditiva de funciones. Administrador principal protegido y también puede ser conductor. Edición CAS y replay idempotente; revocar no elimina vehículos ni boletos/historial. Invitar no exige pago ni crea otra aplicación.

Permisos se comprueban también dentro de las transacciones: guardas de capacidad para registros empresariales y guardas por servicio para operación/GPS/embarque. Prueba5/5 PASS (equipo, roles, acceso operativo, gestión empresarial y distanciaGPS). Incluye carreras de aceptación y aceptación simultánea de invitaciones distintas sin perder roles. Interfaz y pruebas visuales todavía en desarrollo; no declarado desplegado.


## 04 — interfaz de equipo y roles preparada para publicar (2026-11-25)

Implementación conectada a membresías, cuentas y recursos existentes. Equipo y accesos se abre desde Empresa; una acción Invitar persona, funciones adicionales progresivas, ficha/vehículo recuperados, nombre/teléfono reutilizados, WhatsApp directo por número o selector de contactos nativo cuando existe, compartir nativo y copia secundaria. Aceptar vincula cuenta/ficha/vehículo y entra en la interfaz autorizada. Vista previa de funciones sin suplantación, CAS/revisión de conflictos, revocación que conserva datos. Listas estables durante menús/edición; polling operativo no desmonta el equipo.

Superficies adaptadas: pilot, business, Standard y cuenta usan capacidades/etiquetas reales. Finanzas no carga primero un mapa no autorizado; conductor ve Hoy/Mi semana; ventas no ve nómina; flota ve personal básico sin remuneraciones; propietario consulta solo GPS/historial de vehículos concedidos, aunque también tenga contabilidad. Un permiso de metadatos de vehículos no amplía el alcance de GPS. El conductor por salida prevalece sobre el habitual. Los boletos de oficina dejan de ser accesibles al emisor revocado; sus compras personales web se conservan.

Pruebas locales PASS: roles, invitaciones concurrentes/idempotentes, propietario protegido, revisión/edición/revocación, aislamiento, identidad dosPremium/Standard, acceso empresarial, QR/GPS, Alpha navegador55s, empresa11s, Ground19s. Navegador de equipo20s: alta real de cuenta, recurso vinculado, publicación, cambio a ventas/finanzas/flota/propietario y revocación; móvil390 y escritorio1280, sin desbordamiento, fallo503 conserva formulario. Capturas locales revisadas. Ground necesitó esperar la carga real del formulario tras hacer la navegación asíncrona; no se relajaron sus aserciones.

EN PRUEBAS de integración/publicación: workflow conserva todas las pruebas y añade test:organization-team-local como undécimo recorrido; health objetivo0040_organization_invitations. Migraciones0038–0040 aditivas, sustituyen solo vistas/triggers de autorización; no eliminan datos ni cambian membresías durante despliegue. No se ha publicado aún esta entrega.

Continuidad: publicar y comprobar este hito; completar el tema empresarial en pilot/conductor (gap03 detectado), después propietarios/fichas05, asignaciones06, programación07–08, calendario09 y restantes tareas10–13. No cerrar el plan completo ni certificar sensores físicos. Google/correo/SRI reales requieren su configuración/validación independiente; pagos siguen simulados.


## Compatibilidad de revocación — 2026-11-25

Actions45658681226 bloqueó correctamente el despliegue:83/84PASS, fallo del circuito piloto heredado al intentar borrar de una vista de roles. Corregido el endpoint anterior para revocar membresía con guarda SQL de revisión y autoridad, reintento idempotente y rechazo409 de personas con funciones adicionales: deben editarse desde Equipo y accesos para preservar sus otros permisos. Asignación heredada consulta el rol efectivo. Sin cambios de datos o migraciones adicionales. Nueva validación local de circuito/equipo y nueva ejecución de CI requeridas antes de declarar publicación.


## Equipo publicado y comprobado — 2026-12-01

Commit remoto82f698716e1f237e74cd7afe91ecda823e0176e9. Actions45659303511: verify SUCCESS y deploy SUCCESS (2026-11-25),84/84 pruebas y11 recorridos navegador. Comprobación actual: health200,revision organization-team-v1, schema0040_organization_invitations,D1/R2true,pagosdisabled. Asset público pilot/team.mjs idéntico al fuente. URL:https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/. Las migraciones0038–0040 fueron aplicadas por la etapa efectiva de despliegue; no solo compilación. Recorridos automatizados no certifican WhatsApp enviado, cámaras físicas ni GPS de vehículos reales.

Main cambió externamente a c777895bc7a137b4b5d7647e0fe07dd754cb9105 (ci:retire legacy Pages deployment in favor of mockup V2). Pages ahora devuelve una redirección HTML a mockup-v2/dist;SHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17. No es regresión causada por estos commits: no se escribió main ni Pages. Conservar el cambio externo y no restaurarlo ni sobrescribirlo.

04.01–04.18 cuentan con evidencia automatizada integrada y despliegue; aceptación física04.13/04.15 en teléfonos sigue pendiente. H2 completo no certificado. Siguiente trabajo: bloque1 demo nacional, con correspondencia de IDs en docs/NEXT_PHASE_MAPPING.md.


##02.02–02.06 — primera entrega de referencias UI (2026-12-01, EN PRUEBAS)

Operadora: navegación Inicio/Operación/Flota/Equipo/Gestión según permisos; barra inferior móvil y lateral escritorio. Inicio separado de la lista completa: indicadores diarios consultados en D1, ventas simuladas, tres próximas salidas y mapa OpenStreetMap con posiciones recibidas. Sin porcentajes, alertas ni coordenadas del ejemplo. Operación conserva publicación, filtros, QR, programación y enlaces de reservas; Equipo agrupa fichas/accesos/empleados; Flota conserva vehículos/mantenimiento; Gestión conserva empresa/cuenta/clientes/finanzas. La antigua segmentación visual Standard/Premium no duplica menús; capacidades y URLs compatibles conservadas.

Shell con altura100dvh, cabecera y navegación persistentes, desplazamiento interno del contenido. Polling de Inicio conserva mapa; menús abiertos y formularios no se desmontan. Publicar vuelve a la lista operativa y conserva la ruta al recargar. Enlaces legales accesibles desde Gestión.

Pruebas locales: equipo/roles e invitación20sPASS; Ground14sPASS; creación/compra/QR/cámara emulada/GPS27sPASS; permisos API y circuitoPASS; métricas de reserva1/venta1500centavos confirmadas contra compra persistente, ventas ocultas al conductor. Recorrido cuatro unidades/empleados/viajes/GPS y viewport360/390/1280 se está ejecutando después del ajuste de logotipo y mapa. Desbordamiento general evitado; capturas reales revisadas, se corrigió solapamiento logo/nav en escritorio. No hay despliegue de esta entrega todavía.

Pendientes del mismo sistema UX: aplicar las referencias a Inicio/resultados/modalidades y navegación del pasajero, armonizar navegación contextual de herramientas empresariales y completar Crear viaje con horarios/recurrencia. No declarar02 completa ni UI definitiva en todas las superficies por este incremento.


Verificación local final de esta entrega: workspace70.7sPASS, cuatro vehículos/viajes/GPS; logo1280 sin solapamiento, viewport360/390/1280 y navegación fija. Snapshot2026-12-01-02-operator-workspace-ui.md. Pasar a CI/publicación antes de continuar con pasajero.


## Operadora: publicación verificada — 2026-12-01

Commit11742447ed4aac2d7d9e37faf8559f6c3ba5210c;Actions46703973491 verifySUCCESS y deploySUCCESS.84 pruebas y11 recorridos de navegador. Asset /pilot/dashboard.mjs idéntico al fuente; healthD1/R2true, schema0040, pagosdisabled. URL:https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/. Sin migraciones ni datos públicos creados por las pruebas. Mantener pendientes el resto de02 y las pruebas físicas.


##02.02/02.05 — pasajero por pantallas (EN PRUEBAS de publicación)

Inicio con portada/carrusel existentes, modalidades Compartido/Privado/Personalizado y filtro de vehículo independiente. Resultados en pantalla separada, con Cambiar búsqueda y filtros conservados; no una lista debajo de toda la portada. Menú inferior Inicio/Mis viajes/Seguridad/Operadores/Cuenta. Cabecera y navegación persistentes, scroll interno. Se elimina el destino Explorar redundante y se reutilizan registro, sesiones, búsqueda D1, reservas, pagos simulados, boletos/QR, perfiles y GPS existentes. Service worker incorpora iconos usados por la pantalla. Durante una búsqueda las listas antiguas quedan inertes para no abrir selecciones desactualizadas.

Pruebas locales: Alpha43.1sPASS (modalidades, búsqueda vacía y válida, resultados separados, Google simulado al comprar, compra y recuperación entre sesiones, QR/embarque, navegación/historial, privado personalizado); Ground16.9sPASS (bus dos pisos, asiento70, inventario compartido de ventanilla, filtro y compra de vehículo completo desde Privado, dos pasajeros con dos QR individuales); presentación31.3sPASS; cache/assetsPASS. Se corrigió una entrada duplicada de historial al salir de Operadores. La prueba privada se corrigió para exigir dos QR, uno por pasajero, sin cambiar la implementación. Capturas360/390/1280 revisadas y evidencia móvil/escritorio guardada en docs/evidence/2026-12-01/.

Pendiente ejecutar CI/desplegar este incremento. No declarar02 completo: armonizar herramientas empresariales, Crear viaje y restantes pantallas según referencias; completar transporte antes de turismo. Ninguna prueba automatizada equivale a cámara/GPS físicos.


##02.02 — accesos de ventas y totales coherentes

Revisión del mapa de navegación: Ventas de oficina vuelve a estar explícitamente en Gestión → Clientes y finanzas, además del indicador de Inicio. El total diario suma reservas de pasajes y servicios personalizados confirmados/en curso/finalizados, con permisos y empresa correctos; no cuenta ofertas sin aceptar ni ventas de otra operadora. Pruebas locales4/4PASS: solicitud/ofertas/selección personalizada real en Worker,13000centavos en la empresa elegida y0en la otra, permisos de métricas, circuito compartido y notificaciones. Sin migración DB ni pagos reales. Despliegue pendiente de CI de este ajuste.


##02.02–02.06 — continuidad de familias en gestión empresarial

Reutilizados business, company/access y navegación existente; workspace-navigation centraliza las cinco familias y el filtrado por capacidades. Ventas/contactos/finanzas/reportes/remuneraciones se organizan en Gestión; empleados/turnos en Equipo; GPS/mantenimiento en Flota. Las opciones locales se muestran como navegación secundaria de la familia actual; las categorías únicas no añaden un botón redundante. Header/nav persistentes y listas con scroll interno; se preserva posición al actualizar y se restablece al cambiar sección. Se conserva impresión de boletos y colores empresariales. No hay otra app, membresía ni base de datos.

LocalPASS: recorrido empresarial14.2s por navegación real entre familias, clientes, cobro parcial, empleados, nómina, mantenimiento y cuentas por pagar; equipo17.5s por roles/invitación/revocación; Ground15.9s con venta web/ventanilla/privada e impresión del boleto. Viewports360/390/1280 sin desbordamiento del documento, una sola familia activa. Capturas en docs/evidence/2026-12-01/business-390.webp y business-1280.webp. Sin migración DB. Publicación/CI pendientes de este incremento.

Pasajero ya desplegado: fdce8743948c85dc48be54ada24b19b27f0589e1,Actions46706624544 verify/deploySUCCESS; asset navigation.mjs idéntico al fuente. Ajuste de ventas8406e82cbf00eb70df5fc7b5520af2e647337d16,Actions46707790953 verify/deploySUCCESS. Mantener pagos simulados y V1/V2/Pages intactos.

Siguiente diferencia de referencias: Crear viaje progresivo, salida/llegada, frecuencias y vista previa reutilizando programación; no declarar02/07/08 completas por la entrega de navegación.


## Lenguaje de producto y orden de continuidad — 2026-12-01

A petición del propietario se retiran etiquetas de desarrollo/demostración de las pantallas principales y se usan nombres normales: reserva confirmada, forma de pago, finanzas, ventas, liquidaciones. El checkout confirma reservas y servicios; conserva el aviso breve de que no se efectúa un cobro y los campos bancarios de referencia siguen de solo lectura, sin enviar datos bancarios. No se activan pasarelas ni se alteran permisos, importes, estados internos, idempotencia, QR o inventario. Las notificaciones históricas se presentan sin marcadores técnicos; no se reescriben registros ni se modifican V1/V2.

El usuario ordenó enseguida retomar el trabajo designado y no concentrarse en vocabulario. Se interrumpe la búsqueda de etiquetas residuales y se continúa con Crear viaje/programación, conservando los cambios revisados. Pruebas de regresión en ejecución; los cambios de textos de las pruebas corresponden a las acciones visibles nuevas, no se eliminan comprobaciones funcionales.


Verificación del incremento de lenguaje:84/84 pruebas funcionalesPASS (353.6s en el entorno local); Alpha navegador56.1sPASS, gestión empresarial19.2sPASS y compra/QR/GPS30.6sPASS. No se retiraron aserciones de inventario, permisos, persistencia ni pagos; las expectativas de texto se ajustaron a los nombres de acciones. La limpieza queda cerrada y secundaria por instrucción del propietario. Continúa Crear viaje por pasos y programación; trip-wizard.mjs es un borrador todavía sin integrar, no una capacidad publicada.

## Crear viaje progresivo y recurrencia vinculada — 2026-12-01

Reutilizados formulario y servicios existentes. Tres pasos, hora de llegada, frecuencia optativa y revisión de fechas antes de publicar. Selección de vehículo recupera el conductor habitual; una elección distinta se conserva en plantilla, instancias y renovación sin modificar la ficha del vehículo. Migración0041 aditiva con validaciones SQL y aislamiento. La revisión/cancelación conserva campos y no crea salidas. Corregido bloqueo de navegación que se detectó después de confirmar la publicación. Opciones de ruta/paradas permanecen contextuales y su duración sigue la llegada elegida.

Pruebas locales85/85PASS (467.3s compartiendo CPU con navegador). Cuatro recorridos ChromiumPASS: Ground23.9s, workspace89.1s, Equipo25.9s y presentación40.4s. Incluyen serie semanal de tres fechas, cancelar revisión sin escrituras, conductor alternativo preservado, renovación/idempotencia, licencia vencida/empresa ajena/conflictos rechazados, inventario web/ventanilla, bus70plazas, QR y cuatro emisores GPS emulados. Se encontró y corrigió menú deshabilitado después de publicar; se repitieron los cuatro recorridos completos. Ajuste visual final de espaciado y contraste móvil en revisión; no confundir pruebas con teléfonos o GPS físicos.

Despliegue anterior comprobado a32b5e8a/Actions46712094840 verify+deploySUCCESS; health0040/D1/R2true/pagosdisabled. Este incremento0041 todavía pendiente de CI/publicación. Fases02/07/08 globales siguen abiertas. Continuar transporte; la retirada de vocabulario es secundaria. V1/V2/Pages y datos conservados.


Cierre local:85/85 pruebas funcionalesPASS y4/4 recorridos navegadorPASS. Tras el ajuste visual, workspacePASS72.9s y repeticiónPASS75.5s con captura sin transiciones; colores activos móviles comprobados (texto amarillo sobre fondo oscuro). Un recorrido interrumpido alrededor de la reconexión del entorno agotó15s al segundo empleado; la instrumentación añadió trazas únicamente de comandos de empleados de fixtures y la repetición completa pasó. No se cambió lógica empresarial sin causa comprobada ni se presenta ese fallo como corrección de producto. CI debe repetir el recorrido. Capturas revisadas en docs/evidence/2026-12-01/trip-wizard-390.webp y trip-wizard-1280.webp. Publicación0041 todavía pendiente de Actions; siguiente tarea según dependencias del plan, sin volver a limpieza de etiquetas.


Publicación confirmada de Crear viaje:2be3b82add7781d72294d00e33867684f6bb4c03,Actions46770480324 verify/deploySUCCESS. Health público0041_recurring_drivers,revisionworkspace-trip-planning-v1,D1/R2true,pagosdisabled. /pilot/trip-wizard.mjs público idéntico al fuente (cmpPASS). La consulta urllib sin agente recibió403; curl y la verificación de despliegue confirman funcionamiento, sin modificar protecciones Cloudflare. Fuente localab00f39 reconciliada por equivalencia de árbol con commit canónico2be3b82.

##03 — identidad en la operadora y jornada del conductor

Se reutiliza company-identity, configuración publicada y medios R2. theme-colors centraliza las funciones ya existentes; theme.mjs conserva sus exports compatibles. La operadora y el conductor aplican dinámicamente colores/logotipo/nombre publicados. Cambiar de empresa limpia primero la identidad anterior, descarta respuestas tardías y conserva datos conocidos ante desconexión; refresco de configuración como máximo cada60s y al volver a abrir. No aplica borradores ni concede permisos por un color o logotipo. Standard recibe identidad RutasEC conforme al backend; roles del conductor siguen limitados a sus asignaciones. Semántica de errores/alertas preservada. El foreground de grises intermedios corrige el hueco de contraste existente, usando negro cuando #111/blanco no alcanzan4.5:1. Nuevas dependencias incluidas en cachés PWA.

Validación local inicial:Company identityAPI+contraste/respuestas tardías3/3PASS7.5s; editor/recorte/R2/perfil público+dos Premium de identidad oscura/clara+Standard+conductorPASS12.4s. El caso de prueba se adapta a la creación Premium automática del piloto (sin insertar de nuevo la suscripción) y a los IDs de auth_identities; vehículo legado identificado explícitamente en fixture de operación antes de usar asignaciones. No se cambia el producto para eludir esas validaciones. Capturas reales390/1280 en docs/evidence/2026-12-01/identity-workspace*.webp e identity-driver-390.webp. Son fixtures locales y no acreditan participantes/GPS físicos.

Regresión integrada de workspace y Ground en curso antes de commit/despliegue de esta tarea. No hay cambios DB ni cobros reales.03 global sigue EN PRUEBAS por validación transversal y dispositivos físicos; no se cierra el plan171tareas.

Regresión final:Ground16.1sPASS,identidadextendida12.0sPASS,workspace71.9sPASS (3/3,102.5s). Se conservan creación de empleados, cuatro unidades/salidas, conductor limitado, publicación recurrente vinculada, compra/ventanilla/QR y cuatro GPS emulados. Próxima comprobaciónCI/deploy; no DB adicional.

Identidad publicada:d0d0ff136438ffc43be05d91e1557b85f174959e / Actions46772022169 verify/deploySUCCESS. /company/workspace-identity.mjs público coincide exactamente con fuente (cmpPASS). Pruebas87 y11recorridos en CI; sin cambio de esquema (0041). Se mantiene pendiente aceptación física y revisión transversal de toda la aplicación.

##05.01/05.08–05.11 — propietarios vinculados (EN PRUEBAS)

Auditoría: existía rol vehicle_owner y sus permisos/vehículos concedidos, pero no una ficha independiente de propietario. Se añaden registros a la misma DB mediante0042, sin cambiar viajes, reservas, cuentas o asignaciones. Un propietario puede tener varias unidades; un vehículo admite varios propietarios. Si la persona ya es conductor, se enlaza driver_id y se leen nombre/identificación/teléfono de esa ficha, sin crear otra persona ni cuenta. El rol de acceso sigue concediéndose de forma explícita en Equipo.

API existente pilot ampliada con POST /api/pilot/owner y GET /api/pilot/owner-history; requieren fleet.write, empresa activa y sesión. Dashboard entrega fichas completas solamente con fleet.write; conductor recibeowners[]. CAS, idempotencia, validación de empresa en API/SQL y permiso al confirmar escritura. Validación de hasta100vehículos en una consulta JSON, sin100consultas D1. Vínculos históricos se cierran con ends_at, no se borran; archivar preserva vehículos/viajes/reservas e historial, reactivar permite elegir nuevos vínculos. IDs de registros y empresa no son transferibles en SQL.

Flota comparte navegación Vehículos/Conductores/Propietarios. Añadir es acción principal, editar/historial contextuales. Formulario reutiliza conductor o recoge persona nueva, permite seleccionar unidades, contactos adicionales progresivos y estado. Conserva datos ante503; historial muestra unidad/placa y periodos. Fichas de vehículos muestran propietarios actuales. No hay nueva app, suscripción ni acceso implícito.

Primeras pruebas:backend+health4/4PASS9.4s (empresa ajena, múltiples vehículos, conductor sin datos duplicados, conflicto simultáneo200/409, reintento, archivo, historial, permiso de conductor rechazado, SQL y conservación exacta del viaje). Workspace UI77.5sPASS: dos propietarios creados por formularios, conductor reutilizado, recarga, historial, error503con campos conservados y continuación del circuito de cuatro viajes/GPS/compra/recurrencia. Capturas390/1280 revisadas. Suite completa y regresión Ground/Equipo en curso. No marcar05.12ni otras pruebas físicas completas; las cuentas y vehículos reales los incorporará su administración.

Regresión adicionalPASS:Ground19.6s yEquipo16.9s, con bus70plazas, inventario web/ventanilla, QR, roles e invitación/revocación. Última pruebaAPI9.7sPASS, extendida con reactivación y preservación de tres periodos de propiedad. Pages público conservaSHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17 (cambio aV2 del propietario preservado); no se ha modificado. Capturas de propietarios390/1280 revisadas y guardadas.

Cierre local0042:88/88pruebasPASS419.0s; workspace77.5sPASS y regresiónGround/Equipo2/2PASS. Incluye validación de referencias malformadas, restricción SQL que rechaza fichas sin persona ni conductor, archivo/reactivación, historial y preservación del viaje. No se requiere ampliar/repetir la suite tras este cierre salvo cambios o fallos nuevos. Commit y publicación pendientes de Actions; conservar aceptación física pendiente.

Cierre de propietarios:e08c683f1d9eef8b0ada39bdce28071bdb4c4fbe,Actions46774329861 verify/deploySUCCESS. Health0042_vehicle_owners,revisionworkspace-vehicle-owners-v1,D1/R2true,pagosdisabled. /pilot/owners.mjs remoto coincide con el fuente publicado (comparado con gitHEAD, no con cambios nuevos sin publicar).88pruebas y11recorridos CI. No se insertaron propietarios ficticios en Cloudflare; pruebas contra Miniflare temporal.

##05.03–05.07 — ficha de vehículo, kilometraje y documentos

Auditoría/reutilización: premium_vehicle_profiles, premium_odometer_history, trigger de kilometraje creciente y documentos privados/R2 ya existían; faltaba conectarlos a la ficha principal de Flota. Se reutilizan sin crear tablas ni otra fuente de kilometraje. Campo opcional de kilómetros reales declarados: vacío no inventa0; actualización conserva el próximo mantenimiento e historial, y si el kilometraje disminuye se revierte toda la edición del vehículo. Dashboard y ficha leen el mismo registro que mantenimiento.

Matrícula, cobertura/seguro y revisión se cargan desde su grupo contextual en la misma ficha, con reglas de tipo/tamaño/vencimiento existentes y enlaces privados a lo guardado. Foto existente se carga/decodifica en la lista. Error durante un documento posterior permite reintentar sin duplicar vehículo ni cargas ya completadas; cambiar un archivo genera una nueva clave de carga. Vencimientos nuevos solo aparecen cuando se selecciona reemplazo. La revisión documental sigue siendo distinta de la autorización de cuenta.

Estado operativo reutiliza el backend existente. Disponible/mantenimiento/fuera de servicio/pendiente se gestionan en Datos adicionales; la ficha los muestra y Crear viaje solo ofrece vehículos activos. Se conserva la opción de alta en línea y no se añaden prerequisitos de cuentas de conductores.

UX: frameResourceForm comparte cabecera y acciones persistentes entre fichas de vehículo, conductor y propietario; campos con scroll interior, sin perder Cerrar/Guardar. Capturas390/1280 revisadas en docs/evidence/2026-12-02. No cambia navegación general ni módulos de reservas/pagos/QR/GPS.

Pruebas focalizadas5/5PASS34.4s: recursos, gestión empresarial, kilometraje creciente/calendario Premium y propietarios. Verificación atómica de rollback del modelo si disminuyen km, conservación del umbral de mantenimiento y secuencia12000/12500/14000 en el mismo historial. Navegador identidad+workspace2/2PASS89.0s; frame finalGround17.9s yworkspace75.6sPASS; corrección de camposhidden comprobada17.8sPASS. Recorrido finalGround20.4sPASS: año/km/foto+3documentos,503antes del alta y503posterior en seguro, reintento con un vehículo y cuatro archivos únicos, decodificación de foto, ficha recargada con km/enlaces, cabecera/Guardar visibles390/1280, mantenimiento excluido del selector y reactivación, compra/ventanilla/QR. El caso de filtro esperaba el montaje del selector antes de contar opciones; se conserva la aserción, sin cambiar producto por una lectura prematura del test.

Sin migración nueva: esquema0042. Publicación de este incremento pendiente de Actions. No cerrar pruebas físicas ni fases05/11/13 por capturas o coordenadas emuladas. Próxima diferencia del plan: asignaciones temporales y prioridad de conductor por periodo/viaje, conservando todo el historial. La limpieza de etiquetas sigue siendo secundaria.

##Corrección de verificaciónCI — fichas de vehículo

Actions46776527339:88/88tests de backendPASS, comprobación de navegador detenida en workspace porque esperaba texto exacto Conductor1 y la ficha ahora presenta Conductor1·Disponible. Deploy se omitió, por lo que la publicación funcional sigue en e08c683 con0042. Se actualiza la aserción en la fila del vehículo para comprobar nombre+estado y se añade lectura D1 del default_driver_id; no se omite ninguna validación. Regresión focalizada3/3PASS122.9s (workspace76.8s,Equipo16.8s,presentación26.9s). Nuevo commit/re-ejecuciónCI pendientes.

##06 — Reasignación individual0043 (2026-12-02)
- Diagnóstico aislado: una reprogramación en QA produjo200 y un solapamiento de conductor; guard histórico de piloto devolvía409 indebidamente. Corregidos UPDATE SQL y elegibilidad coherente con0031.
- Focalizados anteriores:10/10PASS73.0s; concurrencia venta de asiento7 frente a cambio8→4 y fecha duplicada de programación PASS8.9s.
- Navegador final de workspace PASS85.9s: editar salida, conflicto sin pérdida de campos, guardar, historial/agenda/permisos y pantalla Standard con503/reintento. Capturas390/1280 revisadas y guardadas en docs/evidence/2026-12-02.
- La validación nativa de precio oculto impedía enviar el formulario antiguo; se deshabilitan campos fuera del contexto, conservando las aserciones de envío/guardado.
- Suite completa90/90PASS414.97s. Después de esta suite se añadió guard SQL contra reducción concurrente de capacidad de ficha: verificación focalizada de recursos/asientos2/2PASS16.9s, incluido rechazo directoSQL; CI validará de nuevo todo el commit. Deploy0043 pendiente. GPS/cámara de fixtures, pruebas físicas pendientes.

CI de fuente d973af6: verify(push46950868266, job143711376594) SUCCESS,90/90backend y11/11recorridos Chromium; workspace69.96s. PR46950889857 SUCCESS. Deploy job143716397372 en curso al registrar; no marcar publicación completada todavía.

Publicación0043: Actions46950868266 verify+deploy SUCCESS. Logs verifican migración0043 y deploy de API/web/admin; salud pública por proxy yAPI0043/D1/R2true/pagosdisabled. Cuatro módulos públicos idénticos byte a byte a fuente. Pages200/336bytes/sha2566501902d…f5c17 sin cambios. Cliente Python urllib recibió1010; curl/UA habitual200.

Chromium público390/1280: Standard y entrada de operadora responden200, cuenta/inicio visibles. El certificado del proxy del entorno(emisor OpenAI) no es confiable en Chromium: la comprobación anónima de render usó ignoreHTTPSErrors únicamente en ese contexto local, sin cambiar aplicación/TLS. curl sí verifica cadena yHTTP200. Por esa limitación, no validar instalación/offline(PWA mostró fallo de modo sin conexión), ni acceso autenticado/operación remota por este recorrido. La validación funcional autenticada corresponde a los11recorridos aisladosCI.

06.02/06.04/06.07 —0044local: pruebas de periodos2/2PASS19.85s; guard SQL de embarque, slots, concurrencia, prioridad, QR, cuentas, calendario/renovación y SQL de solapamiento. Regresión previa reasignación/recurrencia elegida2PASS dentro de ejecución3/4; un fixture omitía weekdays requeridos y se corrigió antes de repetir2/2PASS. Primer test nuevo tuvo cierre de fixture incorrecto(r.close en vez de mf.dispose), corregido; no era fallo del producto. Navegador inicial se detuvo en aserción antigua del selector(habitualUUID frente a nueva opción auto); se actualiza expectativa y se añade comprobación del snapshot real enD1, sin omitir validación. Navegador final en curso; no declarar0044publicado.

0044: workspace finalPASS84.35s, editor de periodos abierto desde ficha,503 conserva conductor/motivo, revisar sin escrituras, volver a editar conserva datos, guardado y cancelación restauran snapshot real enD1; publicación individual automática conserva overrideNULL y conductor efectivo. Capturas390/1280 revisadas y archivadas. Suite completa final92pruebas a ejecutar; no publicar hasta validación.

Durante revisión de la suite0044 se reforzó el enlace de previewHash a operatorId/vehicleId/periodId/intervalo, además de revisiones. Sin esa identidad, dos unidades vacías con la misma revisión podían reutilizar una vista previa autorizada de la otra. Permisos por empresa seguían activos; ahora se rechaza también ese cambio de intención. Caso específico añadido dentro de las2pruebas de periodos; ejecución focalizada posterior en curso. CI ejecutará92pruebas sobre el commit final.

0044: suite92/92PASS429.02s. Refuerzo de identidad de vista previa2/2PASS19.71s. Después se completó recuperación de revisión obsoleta y errores de conexión: API2/2PASS22.66s y workspacePASS84.22s con aborto real de fetch,503en revisión/guardado, alta concurrente de otra salida, Actualizar revisión, confirmación sin sobrescritura y cancelación. Finalmente se añadió configuración anterior/posterior del periodo a su auditoría para conservar cambios aunque no existan salidas; ejecución focalizada de esquema/periodos/recuperación en curso. CI ejecutará de nuevo92sobre el commit definitivo.

0044historial definitivo:6/6focalizadosPASS18.71s(periodos2,health3,restore1), antes/después completos y guardSQLboarding incluidos. Último navegador recompilado para comprobar también la presentación del historial; aserción de Cancelada se limita a la fila del periodo porque el estado aparece también, correctamente, en el historial.

Cierre local0044: fuente definitiva congelada. Último workspacePASS79.77s incluye red interrumpida/503, revisión obsoleta, nueva confirmación, guardado/cancelación y lectura del historial con configuraciones conservadas. Pruebas finales6/6PASS18.71s y suite previa92/92PASS429.02s. Listo para commit/CI; no declarar deploy hasta Actions y salud0044.

Actions46960058546:92/92backendPASS y10recorridos de navegadorPASS; Equipo se detuvo en una aserción antigua que esperaba el UUID en el selector y recibió auto. Deploy omitido; público continúa0043. Se corrige la expectativa y se añade comprobación del conductor real y overrideNULL enD1; se conservan aceptación de invitación, agenda independiente, roles y revocación. No se omite ninguna prueba. Revalidación focalizada y nueva publicación pendientes.

Equipo corregido: recorrido completoPASS15.46s, invitación/aceptación/cuenta independiente, publicación automática con snapshot real, múltiples roles y revocación. Solo cambia la prueba y sus evidencias; código funcional0044 conserva la fuente740bd3d. Nueva ejecuciónCI necesaria para desplegar.

Cierre remoto0044: e561e7bc19d6af883170c47ffa51e71ae8fb7809(funcional740bd3d), Actions46961760192 verify+deploy SUCCESS;92/92backend y11/11recorridos de navegador. D1 migrada0044_driver_periods; salud pública workspace-driver-periods-v1/D1true/R2true/pagosdisabled. Cinco archivos públicos(driver-periods/resources/app/trip-fields/pilot.css) idénticos byte a byte a fuente. Pages200/sha2566501902d…f5c17 sin cambios. No se crearon datos públicos ni infraestructura duplicada. Pruebas físicas y resto de fase06 permanecen pendientes.

06.05local: API6/6PASS35.89s yworkspacePASS85.66s; responsable laboral distinto de conductor, filtro y asignación real enD1, datos de responsable conservados y nueva publicación visible al restablecerTodos. Capturas390/1280 revisadas. Ver docs/ASSIGNMENT_STATUS.md; publicación pendiente. Lectura limitada300registros existente, escala/paginación09.03-PAG pendiente; estado vacío acota la afirmación a esta lista.

06.08 APIvalidadaPASS12.47s: reutilización de ficha/endpoint, habitual nuevo solo en nuevas salidas, instantáneas previas y QR/km/layout preservados, idempotencia/403, cuentas independientes y temporal prioritario con cancelación revisada. GUI en comprobación. Ver docs/HABITUAL_DRIVER.md. No desplegado todavía.

Cierre local06.08: APIPASS12.47s yworkspaceintegradoPASS86.17s; selección de nuevo habitual desde ficha, persistencia, revisión con nombre efectivo al publicar, snapshot anterior conservado. El recorrido incluye además06.05, periodos,93serán ejecutadas enCI(incluida la nueva prueba de habitual) y11navegadores. Se reutiliza la función existente; única modificación de producto06.08 es aclarar su alcance en la ficha. Publicación pendiente.

Cierre remoto06.05/06.08: commits cda82c587e7d43b28a38513c513a1c73d84fe930 y7150342c53a00ff866cf5599f3fcfe3e6d166295 publicados; Actions46967753420 verify+deploy SUCCESS,93/93backend y11/11navegadores. Salud0044_driver_periods/revisionworkspace-assignment-status-v1/D1true/R2true/pagosdisabled. App/resources/departure-editor/CSS públicos idénticos a fuente. Pages conserva sha2566501902d…f5c17. Sin nueva migración ni infraestructura. Preservar límites09.03-PAG, servicios privados sin departure y pruebas físicas; no cerrar fase06 global por este incremento.

07.07/07.08 local: cuatro pruebasAPI de ida/regresoPASS27.71s; GUI finalworkspacePASS103.04s yGroundPASS30.35s. Durante revisión se reprodujo un defecto operativo anterior en /tmp/pair-active-tracking-repro.log: inicio de ida200, regreso200, dos seguimientos reales activos del mismo vehículo. La suite amplia anterior se interrumpió al quedar desactualizada(antes de resultado final); no declarar97PASS. Se añade guardSQL de unicidad activa por vehículo para servicios reales(compartidos/fijos/personalizados), sin alterar filas existentes ni modo simulador, y respuesta409. Revalidar nueva prueba concurrente, operaciones, GPS y suite final98.

## 2026-12-03 — 07.07/07.08 ida/regreso y exclusión de vehículo activo
- Dirigidas:8/8PASS58.214s (roundtrip5, boarding, GPS, pilot circuit). Publicación atómica, reintentos, conflictos, aislamiento de QR/asientos/tramos, licencias por fecha y guard de inicio de vehículo.
- Workspace Chromium finalPASS92.394s, incluido cuatro vehículos reales del fixture simultáneos, periodo/habitual, edición, publicación de dos trayectos, retorno entre pasos y tarifa/embarque diferentes. Ground final con guardPASS18.647s; CI repetirá todos. Capturas390/1280 inspeccionadas y archivadas docs/evidence/2026-12-03.
- Fallo reproducido: dos operaciones de inicio para una unidad daban200/200 y dos tracking activos. Guard SQL0045 produce un solo200 y otro409; terminar libera la unidad para siguiente servicio, incluido privado. No se modifican filas históricas.
- Suite general final en ejecución; la anterior interrumpida no se cuenta como validada. Sin pruebas físicas ni posiciones GPS de producción generadas.

Suite general final98/98PASS490.208s. Commit canónico ad70600efed1459b21e3cd2d8b47439ab6775f7b; Actions47021697508 en ejecución. Checkout limpio sincronizado mediante rebase sin reset.

Cierre comprobado: ad70600 / Actions47021697508 verify+deploy SUCCESS;98backend+11navegadores. Salud pública0045_return_pairs/workspace-roundtrip-publish-v1/D1/R2true/pagosdisabled; seis assets exactos y Pages intacto. Verifyjob143964731568; deployjob143967751979. No se ejecutó restauración. Siguiente diferencia07.02 sin declarar fase global completa.

07.02 en pruebas: evidencias y fallos/correcciones registrados una sola vez en docs/REUSABLE_ROUTES.md; nuevas pruebas en tests/reusable-routes.test.mjs, recorrido workspace ampliado sin retirar ningún caso.

Cierre07.02: Fuente4c1bc5f; Actions47025470821 verify+deploy SUCCESS,100backend+11navegadores; health0045_return_pairs/workspace-reusable-routes-v1/D1/R2true/pagosdisabled; cuatro assets públicos exactos y Pages intacto. Evidencia detallada en docs/REUSABLE_ROUTES.md; siguiente08.01 en CURRENT_STATE.md. Sin cierre global de fases ni aceptación física inventada.

08.01: pruebas, fallos y correcciones en docs/SCHEDULE_TEMPLATES.md; se conservan todos los casos y se añaden tests/schedule-templates.test.mjs y flujo workspace.

Cierre08.01: Fuente03b2c56 / Actions47034581288 verify+deploy SUCCESS;102backend+11navegadores, health0045_return_pairs/workspace-schedule-templates-v1/D1/R2true/pagosdisabled; tres assets exactos y Pages intacto. Evidencia única docs/SCHEDULE_TEMPLATES.md. Continúa08.03; no cerrar fase08 ni aceptación física por este incremento.

08.03: evidencia, fallos y correcciones únicos en docs/RECURRENCE_INTERVALS.md. Se mantienen comandos/suites/casos; fechas y agenda explícitas corrigen supuesto de medianoche sin reducir las siete publicaciones del circuito.

Cierre08.03: Fuente7750886 / Actions47150480945 verify+deploy SUCCESS;110backend+11navegadores; health0046_recurrence_intervals/workspace-recurrence-intervals-v1/D1/R2true/pagosdisabled; seis assets exactos y Pages intacto. Evidencia única docs/RECURRENCE_INTERVALS.md; continúa08.04/08.05 según CURRENT_STATE.md. No cierre global de fase08 ni aceptación física inventada.

08.04/08.05 EN PRUEBAS: selección múltiple y horario por unidad, API atómica/0047aditiva, evidencia única docs/PROGRAM_GROUPS.md.3pruebas nuevas y workspace ampliado pasan; regresión completa/CI/publicación pendientes.171tareas/GROUND intactos.

Cierre08.04/08.05 VALIDADA(software): Fuente dd355befe782a97ec759309eac8c539f726b55a8 / Actions47159133881 verify+deploySUCCESS;113backend+11navegadores. Health0047_program_groups/workspace-program-groups-v1/D1/R2true/paymentsdisabled; cinco assets exactos y Pages intacto. Evidencia única docs/PROGRAM_GROUPS.md. Continúa08.06; no cierre de fase08 ni certificación física.

08.06 EN DESARROLLO: regreso recurrente derivado de cada ida, pares0045/grupos0047 reutilizados,0048compatible y renovación conjunta. Evidencia única docs/RECURRING_RETURNS.md; pruebas dirigidas pasan, UI/regresión completa/CI/despliegue pendientes. No cierre de fase ni certificación física.

Cierre08.06 VALIDADA(software): Fuente0a398034210820cc1508bbb34e81cccf6edfa6b8 / Actions47166330185 verify+deploySUCCESS;119backend+11navegadores. Health0048_recurring_returns/workspace-recurring-returns-v1/D1/R2true/paymentsdisabled; seis assets exactos y Pages intacto. Evidencia única docs/RECURRING_RETURNS.md. Continúa08.07, sin cierre global ni certificación física.

08.07 EN PRUEBAS: recuperación por fecha ya implementada y reutilizada; nueva prueba nocturna/renovación/agendas aisladas y regresiones5/5PASS41.826s. Evidencia única docs/SCHEDULE_DRIVER_RECOVERY.md. Sin cambio de producto/esquema/UI; suite completa/CI pendientes.

Cierre08.07 VALIDADA(software): Fuente c58bead3443bbdfd100f3cd991e6c0f31a3d48c0 / Actions47168982679 verify+deploySUCCESS;120backend+11navegadores. Local120/120PASS589.312s; CI120/120PASS172.866s. Health0048/workspace-recurring-returns-v1/D1/R2true/paymentsdisabled; seis assets exactos y Pages intacto. Evidencia única docs/SCHEDULE_DRIVER_RECOVERY.md. Continúa08.08, sin cerrar fase08 ni aceptación física.

08.08 EN PRUEBAS: revisión completa de fechas/llegada/conductor mediante detalle nativo desplegable y compartido; confirmación fija.9dirigidasPASS45.227s, UI ampliada en ejecución. Evidencia única docs/GENERATION_PREVIEW.md; no migraciones ni nuevas APIs.

Cierre08.08 VALIDADA(software): Fuente c4908a54989236d93fe88420d0a18999d6f9c3f1 / Actions47173746427 verify+deploySUCCESS;121backend+11navegadores. Local121/121PASS658.338s; CI121/121PASS163.733s. Health0048/workspace-generation-preview-v1/D1/R2true/paymentsdisabled; siete assets exactos y Pages intacto. Evidencia única docs/GENERATION_PREVIEW.md. Continúa08.09, sin cierre global de fase ni certificación física.

08.09 EN PRUEBAS: contexto de unidad/conductor/fecha para cruces, pendientes informados sin bloquear publicación y errores del creador conservando campos.10dirigidasPASS88.708s; UI primera106.492s; ajuste visual de error duplicado en comprobación final. Evidencia única docs/SCHEDULING_DIAGNOSTICS.md; sin migración/API nueva.

Cierre08.09 VALIDADA(software): Fuente faecc73eaf4ab982fc9be8869f7c9e7486d6985f / Actions47219873356 verify+deploySUCCESS;122backend+11navegadores. Local122/122PASS664.677s; CI122/122PASS169.706s. Health0048/workspace-scheduling-diagnostics-v1/D1/R2true/paymentsdisabled; siete assets exactos y Pages intacto. Evidencia única docs/SCHEDULING_DIAGNOSTICS.md. Continúa08.10, sin cerrar fase08 ni aceptación física.

08.10 VALIDADA(software): idempotencia/PK de comandos, índice único de ocurrencias, slots y renovación conjunta existentes comprobados con122backend+11navegadores de Actions47219873356 (faecc73), ya publicados. No cambio de producto ni pruebas repetidas sin causa; evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md.

08.11 VALIDADA(software): plantilla/grupo genera departures y slots ordinarios por fecha; catálogo, inventario, cancelación y QR independientes comprobados con la entrega faecc73/Actions47219873356 (122+11PASS). Sin cambios de producto ni repetición de pruebas; evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md#0811.

08.12 EN PRUEBAS: publicación masiva existente reutilizada; prueba de rollback ajustada para fallar después de todas las operaciones de dominio, con comprobación del error D1 exacto y ocho contadores.7dirigidasPASS47.762s +3casos finalesPASS24.938s. Sin cambio de producto/UI/esquema; evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md (sección08.12).

08.12 VALIDADA(software): fuente2072257c5c49c5ab622dca373ab58d678e51fbc3 / Actions47223606703 verify+deploySUCCESS;122backend+11navegadores. Local122/122PASS624.827s; CI122/122PASS130.187s.0048/workspace-scheduling-diagnostics-v1/D1/R2true/paymentsdisabled/siete assets exactos/Pages intacto. Evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md, sección08.12.


## 08.13 — Copia de programación, en pruebas

Resultados verificables y pendientes en [GROUP_SCHEDULE_TEMPLATES](docs/GROUP_SCHEDULE_TEMPLATES.md). No validada todavía; conservar aceptación física independiente.


08.13 VALIDADA(software): fuente4b020d64ad1431c20cb50d25a18ebc2999fa7353 / Actions47229976715 verify144694180187 y deploy144698392294 SUCCESS;124backend+11navegadores. Local124/124PASS761.308s; CI124/124PASS182.550s.0048/workspace-group-templates-v1/D1/R2true/paymentsdisabled/ocho assets exactos/Pages intacto. Evidencia única docs/GROUP_SCHEDULE_TEMPLATES.md.


08.14 EN PRUEBAS: edición individual existente reutilizada; cancelación accesible en menú contextual, confirmación clara, error/reintento y control de revisión. Guardas transaccionales trips.write para cancelación y recurring_stop.2dirigidasPASS34.724s;11navegadoresPASS y workspace final117.603s. Sin migración. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md; backend completo/CI/deploy pendientes.


08.14 VALIDADA(software): fuentede7b5a57f1aa0178dbe79c100dcdc31956cd001f / Actions47234124481 verify144708597374 y deploy144712228085 SUCCESS;126backend+11navegadores. Local126/126PASS748.195s; CI126/126PASS131.964s; workspace final117.603s.0048/workspace-instance-changes-v1/D1/R2true/paymentsdisabled/nueve assets exactos/Pages intacto. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md.


08.15 EN PRUEBAS: edición de futuras salidas publicadas por periodo/horario/unidad, revisión sin escrituras y guardado individual existente con resultados/retry idempotente. Plantilla y finalizadas intactas.2API PASS14.209s;11navegadores localesPASS, workspace final126.473s con respuesta perdida tras commit y reapertura del nuevo horario. Sin esquema/infra nuevos. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md; suite backend completa y CI/deploy pendientes.


08.15 VALIDADA(software): fuente4c902780ca85207dd5f55bbb43c852e937b8b4c6 / Actions47238818385 push verify144724731128 y deploy144727479161 SUCCESS;128backend+11navegadores. Local128/128PASS739.405s; CI128/128PASS132.858s; workspace126.473s.0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md.


08.16 EN PRUEBAS: producto existente reutilizado sin cambios. Nueva prueba de sustitución con asiento vendido PASS9.660s: incompatibles rechazan API/D1 sin pérdidas; compatible conserva IDs/claims/QR/tarifa y evita duplicados/reventa. Full129 y CI pendientes. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md, sección08.16.


08.16 VALIDADA(software): fuente de pruebasb645b10cd5300eafbc8629252153fb1b36e88201 / Actions47261863508 verify144802988327 y deploy144805555115 SUCCESS;129backend+11navegadores. Local129/129PASS661.766s; CI129/129PASS146.850s. Producto/UI/esquema idénticos a15;0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md, sección08.16.


08.17 BLOQUEADA(datos/elección reales): generador4unidades/56salidas ya comprobado y desplegado; falta identificar operadora, cuatro vehículos/conductores y semana elegida. No se afirma ausencia de registros; no se publicaron viajes presembrados. PLAN321 exige recursos reales;09.01dependeFase08validada. Solicitud de datos pendiente por async. Evidencia única docs/REAL_PILOT_WEEK.md; sin código/migración/despliegue nuevo.


Nueva metodología04dic: ejecución por bloques,171tareas conservadas/76restantes trazadas; aceptación física08.17pendiente sin bloquear software. Reutilizar129pruebas/11navegadores y evidencia por producto sin cambios; regresión completa/CI por bloque funcional, sin eliminar suites. B1calendario EN DESARROLLO. Ver docs/EXECUTION_BATCHES.md.


## 2026-12-04 — Metodología por bloques y calendario publicado
AGENTS/EXECUTION_BATCHES conservan171tareas/GROUND y separan aceptación física.09.01–09.12 software validado conjuntamente: fuente bb0a00a21c4788593bbab31086209f98f0ffc13a, local131/131PASS, CI47351723014 verify145105622292/deploy145110829224 SUCCESS,11navegadores. Health y12assets exactos; Pages intacto. Evidencia única docs/CALENDAR_EXECUTION.md; cobertura reutilizable/brechas en docs/EXISTING_FUNCTIONAL_COVERAGE.md.12.18 y aceptación física pendientes; continuar B3/B4 sin reconstruir B2 existente.


## 2026-12-04 — B3 ejecución por servicio · EN PRUEBAS
Incremento11.01/02/03/14–17 y13.09 sobre flota/GPS existentes: preparación, lecturas/notas y horas/actores con guardas atómicas; migración aditiva0049. Dirigidas4PASS y dependencias2PASS; workspacePASS131.062s, Alpha/presentación2PASS90.345s. Regresión general y publicación pendientes. Evidencia única docs/SERVICE_EXECUTION.md; GPS físico/H8 y resto de B3/B4 no se certifican por asociación.


## 2026-12-04 — Incremento B3 publicado · software VALIDADA
Fuente8694184; local135/135PASS767.516s, CI backend135/135PASS216.527s y11suites de navegador. Actions47411319451 verify145315276648/deploy145320455550 SUCCESS. Health service-execution-v1/schema0049, D1/R2true/pagosdeshabilitados,14assets exactos y Pages intacto. Evidencia única docs/SERVICE_EXECUTION.md + docs/evidence/execution-batch/deployment.json. Preparación/lecturas por servicio implementadas; H8/GPS físico y resto de alcance integral pendientes. Siguiente bloque B4 según CURRENT_STATE.


## 2026-12-04 — B4 gestión empresarial · EN PRUEBAS
Ausencias/vacaciones, capas empresariales y distribución interna de liquidaciones implementadas; migraciones aditivas0050/0051. Evidencia única docs/COMPANY_EXECUTION.md y capturas docs/evidence/company-batch. Dirigidas y recorrido empresarial ampliado PASS; regresión138 y CI/deploy pendientes. Continuar todos los bloques autorizados, separando revisión humana/SRI y arrastres privados.


## 2026-12-04 — B4 publicado · incremento software VALIDADA
Fuenteebb959d, local138/138PASS778.818s, CI backend138/138PASS207.828s+11suites. Actions47441613095 verify145420512258/deploy145424684954 SUCCESS; health company-calendar-v1/schema0051/D1R2true/pagosdeshabilitados,15assets exactos, Pages intacto. Evidencia única docs/COMPANY_EXECUTION.md + company-batch/deployment.json. Continúa operación pendiente11.13/perfiles privados y B5; SRI/humanos pendientes explícitos.


## Operación y cierre software B5 — EN PRUEBAS
11.13 y perfiles privados06 implementados conjuntamente con permisos/QR/GPS/periodos e historial, sin reconstruir reservas ni empresa. Evidencia única docs/OPERATION_COMPLETION.md; matriz/pedientes en docs/FINAL_ACCEPTANCE.md. Dirigidas7PASS69.029s y dependencias7PASS59.328s; workspace121.402s; presentación final44.264s tras nueva lectura GPS emulada, sin relajar aserciones. Regresión145/CI/deploy pendientes. Validaciones físicas/fiscales/Senior separadas.


El cierre software quedó desplegado y verificado en Cloudflare con el commit dc7842f y Actions 47450558200. Pasaron 145 pruebas locales y en CI, además de 11 suites de navegador. Health confirma transport-operations-v1, esquema 0053, D1 y R2 operativos. Los 19 archivos contrastados coinciden con el build y el contenido de Pages conserva su hash. Evidencia en docs/evidence/private-operation/deployment.json. La aceptación física, SRI y las revisiones especializadas siguen pendientes.
