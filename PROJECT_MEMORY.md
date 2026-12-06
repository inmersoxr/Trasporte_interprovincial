# Bloque activo B1-CALENDARIO

Nueva metodología04dic: ejecución por bloques,171tareas conservadas/76restantes trazadas; aceptación física08.17pendiente sin bloquear software. Reutilizar129pruebas/11navegadores y evidencia por producto sin cambios; regresión completa/CI por bloque funcional, sin eliminar suites. B1calendario EN DESARROLLO. Ver docs/EXECUTION_BATCHES.md.

# Continuidad — 08.13 en pruebas

Copia de programaciones completas sobre el sistema actual. Evidencia única: docs/GROUP_SCHEDULE_TEMPLATES.md; estado operativo: CURRENT_STATE.md. Sin migración ni infraestructura nueva.

# Continuidad — 2026-12-03

Fuente07.07/07.08 ad70600 publicada en rama activa. Suite local98/98PASS490.208s; workspacePASS92.394s y groundPASS18.647s. Actions47021697508 verify+deploy SUCCESS; salud0045/workspace-roundtrip-publish-v1 y seis assets exactos comprobados; Pages intacto. Ver docs/ROUND_TRIPS.md y snapshot2026-12-03-01.08.06 pareado recurrente pendiente; no duplicar sistemas ni cerrar pruebas físicas.

# Instrucción vigente del propietario — 2026-11-25

La especificación consolidada de las nueve tareas está en [docs/NEXT_PHASE_SPEC.md](docs/NEXT_PHASE_SPEC.md). Leerla obligatoriamente. El propietario solo ha asignado el bloque 1 a Codex; finalizarlo antes de iniciar los siguientes bloques. No reiniciar ni duplicar el plan maestro: al finalizar el bloque actual, mapear las nueve tareas a los IDs existentes y completar diferencias. Para la siguiente fase prevalece dicha especificación sobre instrucciones históricas incompatibles, en particular conservar la interfaz anterior o prohibir datos ficticios: se exige demo funcional con datos nuevos aislados y rediseño de tres interfaces, sin tocar Pages. Las referencias gráficas definitivas están pendientes del propietario. No marcar tareas como implementadas por esta actualización documental.

---

# Registro anterior (histórico cuando contradiga la instrucción vigente)

# Prioridad vigente — plan completo después de la presentación

El usuario informó que el piloto ya fue presentado y ordenó retomar íntegramente PLAN.md (fases00–13 y ampliaciónGROUND), con UX/UI como criterio obligatorio. Los recortes históricos de presentación no son un criterio para cerrar el producto. Reutilizar lo implementado; recuperar claridad del demo sin modificar Pages ni copiar sus datos ficticios. No pedir aprobaciones ordinarias entre fases. No confundir recorridos automatizados ni funciones visibles con aceptación de todo el plan. Mantener pagos simulados, datos, permisos y arquitectura única. La siguiente tarea es Fase02: coherencia de navegación y flujos en todas las superficies; después continuar dependencias y tareas abiertas del plan.

# Prioridad inmediata R3 — fichas vinculadas y confirmación de compra

Crear/listar/editar vehículos y conductores en pestañas de recursos; conductor habitual por vehículo, selección y cambio por salida, histórico persistente. Fichas no requieren cuentas/invitaciones. Conservar Standard/Premium y navegación inferior. Pago simulado debe abrir directamente el boleto/QR confirmado por backend, sin depender de otra lectura del historial. El usuario pide publicar inmediatamente ambos cambios, sin otra auditoría general. Mantener plan maestro, datos, permisos, Pages y pagos reales desactivados.

# Prioridad vigente — funcionalidad completa accesible, interfaz nueva

La simplificación anterior NO autoriza ocultar módulos Standard/Premium. Mantener interfaz actual y navegación inferior; entrar en Operadores cambia al espacio de operadora con secciones Standard y Premium. Standard: viajes, creación, vehículos, reservas y empresa. Premium: en vivo, vehículos, empleados, gestión empresarial y empresa. Sin destino Avisos. Reubicar Vista de pasajero y Mi cuenta dentro de Empresa del menú inferior; no eliminarlos ni mantener accesos textuales arriba. El demo histórico es referencia de funciones y campos, no una pantalla que deba sustituir a la interfaz actual.

Las listas de vehículos y empleados se generan con registros propios persistentes. Un viaje puede vincular vehículo y persona responsable de la ficha laboral, sin hacer obligatoria una cuenta/invitación para esa persona. En vivo debe mostrar viajes activos de la empresa con persona, vehículo y GPS recibido, incluidos cuatro simultáneos; nunca posiciones de demo. El pasajero elige viaje/asiento, pago ficticio crédito/débito/transferencia, boleto completo/QR; operador escanea, embarca, inicia, transmite GPS y finaliza; compartir publicación y seguimiento por WhatsApp/menú nativo. Pagos siguen simulados; no pedir ni enviar datos bancarios reales. Preservar demo Pages, datos y plan maestro.

# Prioridad simplificada del propietario — 2026-11-24

La instrucción más reciente reemplaza los prerrequisitos de conductores/invitaciones para esta entrega. Circuito único: crear empresa → crear/publicar viaje con el formulario del demo (vehículo y plazas incluidos) → compra persistente desde otra sesión → QR → operador escanea/inicia/GPS/finaliza. Navegación inferior de app. No exigir alta de conductores, aceptar invitaciones, registrar previamente flota ni verificar contactos para publicar en el piloto. Mantener cuentas/permisos básicos existentes, pagos simulados y demo Pages intacto. Plan completo conservado para después; no borrar datos ni funciones históricas.

# RutasEC — Memoria persistente del repositorio

## Prioridad de presentación — 2026-11-24
Usuario ordena no parar por cada fase/prueba física: mantener plan completo y entregar ahora circuito básico empresa, vehículos reales introducidos por usuario, conductores invitados con acceso aislado, agenda diaria/semanal, viajes publicados, compra simulada/QR, embarque, inicio y GPS. Pruebas físicas quedan pendientes sin bloquear implementación/despliegue. Vista /pilot/ y /join/ reutilizan APIs/sesiones/reservas/cámara/GPS existentes; migración0030 extiende elegibilidad explícita de entrenamiento sin documentos/badges falsos. API/Chromium integrado pasa; preparando regresión y despliegue. Ver PRESENTATION_PILOT.md y PROGRESS.md. No declarar todo el plan/fases completado por este recorte.


## Plan maestro y H1 autorizado — 2026-11-24
AGENTS/PLAN/PROGRESS/TESTS publicados con171tareas/fases00–13. Fase00 auditada y validada en commits00.01–00.06; snapshots históricos preservados. Nueva instrucción permite registro piloto sin verificación, teléfono internacional prioritario y correo alternativo; no equivale a posesión del contacto ni permite admin global. H1 implementado y desplegado3186c93c/Actions45333404724 SUCCESS72pruebas+7navegadores: auth_phone_accounts/auth_pilot_users/migración0029, sesiones/contraseñas existentes, creación owner de organización y trial Premium gratuito por flags, sin alterar organizaciones previas ni pagos reales. Dos contextos independientes automatizados PASS; remoto schema0029/pilot-access-v1/D1/R2true, flags de acceso/Premium true y UI pública verificada. Prueba física01.09 pendiente; H1 está entregado para realizarla. No cerrar Fase01 ni avanzar a validación física ficticia. Guía H1_PILOT_ACCESS.md.

Branding público /about/, /privacy/, /terms/ publicado1c0c6289/Actions45330995683 SUCCESS y HTTP200/Chromium anónimo390/1280 PASS, contacto autorizado rutasecuador45@gmail.com. Google preparado ded3bb70/Actions45322538944 con71pruebas+6navegadores; activación real pendiente de credenciales/consentimiento.


## Preparación Google OAuth — 2026-11-24
Usuario configura cliente Web Rutas Ecuador. Orígenes JavaScript vacíos; callbacks reales web/standard-api y admin/platform-api en docs/GOOGLE_OAUTH_CURRENT.md. Reutilizar identity.mjs, D1/usuarios/sesiones y correo existentes; no reconstruir autenticación. Preparada carga de credenciales GitHub→Worker API por stdin sin logs, comprobación remota de callbacks y retorno a empresa/identidad. Google se muestra antes del formulario de correo y su elección limpia desafío de correo pendiente. Client ID público puede proporcionarse; Secret solo GitHub Actions secrets o secreto API en Cloudflare. Sin credenciales reales aún, no declarar Google activo ni probar consentimiento real.


## Corrección de acceso — 2026-11-24
Usuario solicita ojo de contraseña y diagnosticar correo no recibido. Implementado helper compartido accesible en cuenta/admin; registro/recuperación muestran bloqueo contextual y no prometen envío con emailfalse. Publicado712c49d y seguimiento1e07bbb, Actions45319595023 verify/deploy SUCCESS,69 pruebas y seis recorridos PASS. Chromium remoto comprueba ojo, teclado, aviso único/no promesa de envío y360/390/1280; activos cuenta/admin coinciden con fuente, Pages intacto. Chromium correo local PASS11.24s. Remoto confirma ausencia de AUTH_EMAIL_FROM y AUTH_EMAIL binding o RESEND_API_KEY; sin transporte no puede llegar código. No saltar verificación ni crear usuarios ficticios. Snapshot2026-11-24-zzz-account-password-mail.md contiene entrega y límites.


## Entrega empresarial autorizada — 2026-11-24
Usuario exige completar personalización y módulos parciales/pendientes del inventario, con UX por tareas y recorridos móviles, no botones aislados. Esta autorización amplía el alcance previo que solo auditaba ERP; mantener pagos simulados, demo/main intactos, S1/0025 pospuesto y servicios fiscales reales sujetos a configuración externa.

Identidad0027 y gestión empresarial0028 implementadas y probadas localmente. Editor progresivo, recorte/R2/galerías/vistas previas y temas dinámicos; portal con cinco destinos, flota GPS real, kilometraje, mantenimiento/alertas, fichas/turnos/remuneraciones, venta de oficina sobre inventario compartido, directorios, cuentas por cobrar/pagar, pagos/reversos simulados, gastos, liquidaciones e informes. Fiscal: configuración de emisor de pruebas/preparación JSON, no factura autorizada; falta certificado/adaptador SRI verificado. Nómina y márgenes son de gestión, no certificación laboral/fiscal. Entrega remota c1754e0 verificada por Actions45309144150 SUCCESS:69/69 y seis flujos Chromium PASS, migraciones0027/0028 aplicadas, healthenterprise-identity-v1/schema0028/D1/R2true. Pruebas locales70/70 incluyen S1 local que quedó excluido del paquete publicable. Activos desplegados coinciden con fuente; main/Pages intactos. Ver docs/ENTERPRISE_PILOT.md y snapshot2026-11-24-zz-enterprise-delivery.md para estado final de publicación. Google/correo reales continúan bloqueados por configuración externa; no se sembraron compañías ni sesiones ficticias en remoto.

## Premium e identidad — auditoría2026-11-23
Usuario autoriza auditoría integral y posterior personalización, sin ampliar ERP ni tocar demo. Inventario en PREMIUM_AUDIT_IDENTITY.md; snapshot2026-11-23-zzz-premium-audit.md. Reutilizar perfiles/R2/miniapp; faltan tres colores/editor dual/borrador/galerías/tema global por contexto. Hallazgos: Standard profile() permite accent sin gate; perfil público no unifica vencimiento comercial. Corregir backend antes de editor. No afirmar personalización nueva implementada ni nómina/fiscal/proveedores operativos.

## GPS real — desplegado2026-11-23
Entregado75d0dee957b551fe62caef49f8398ebc454e4ceb/Actions45248557135 SUCCESS:66/66 tests y cuatro flujos Chromium (Alpha/correo/plataforma/GPS emulado). Migración0026/API/web/admin existentes activados; healthlive-gps-v1/schema0026/D1/R2true, pagosdisabled. Leaflet/OSM, transmisión autenticada/asignada, historial con captura/recepción separadas, cola IndexedDB por cuenta/viaje, recuperación, última posición/frescura, orientación y ruta/ETA estimadas. Standard no reproduce ningún movimiento simulado; demo comercial intacto. Tokens públicos aleatorios/hash12h/revocación/fin; receptor sin cuenta. RemotoHTTP/Chromium PASS: privados401/tokens inválidos404, menús/360/390/1280/sin errores, enlaces desconocidos sin vehículo simulado. Cuatro módulosGPS publicados coinciden byte a byte con fuente; SW incluye la cola. OSMtiles PNG200/OSRMruta200 comprobados. Pages SHA256 idéntico/main0e893488 intacto. Sin ubicaciones sintéticas, cuentas, reservas ni cobros remotos de prueba. S1/0025 y sus modificaciones NO publicados.
Bloqueos/límites: alta Google/correo siguefalse; no GPS físico/dos teléfonos reales ni segundo plano certificados. PWA requiere permiso/app abierta cuando navegador lo permita. Android: contrato y permisos preparados, sin plugin/servicio/APK compilados. No afirmar piloto físico completo. Guía GPS_PILOT.md y snapshot2026-11-23-zz-gps-implementation.md incluyen uso/ensayo pendiente/costos/rollback.

## Seguimiento solicitado — 2026-11-23
Auditoría local y asset HTTP desplegado confirman solo estados inicio/fin, enlace copiable y simulador demo separado: NO GPS real. Usuario requiere conductor asignado enviando ubicación, dueño observando y pasajero compartiendo. Pendiente implementar ingestión autenticada/visor/control de enlaces/frescura; no decir habilitado. PWA no garantiza actualizaciones con pantalla bloqueada o segundo plano: piloto visible/con permiso/conexión; continuidad real exige solución adicional. Snapshot2026-11-23-tracking-audit.md.

## Prioridad piloto — 2026-11-22
Usuario pospone seguridad integral: conservar plan y trabajo S1 local sin desplegarlo ni ampliar controles. Priorizar alta simple, perfil/fotos/flota, un viaje, compra simulada entre teléfonos, inventario global, aviso e ingresos de prueba visibles Standard. Consulta remota auth/config22nov confirma email=false/google=false; faltan remitente y transporte de correo, Google se configura después. No prometer acceso piloto hasta resolver correo normal y revisar autoridad/documentación existentes. Ingresos persistidos en payments no equivalen a panel Standard visible: revisar/completar antes de presentación; no exigir Premium para ver ventas básicas. Guía PILOTO_OPERADOR_PASAJERO.md.

## Seguridad integral S1 — 2026-11-21, LOCAL
Nueva autorización exige arquitectura transaccional/antifraude sin pagos reales ni controles avanzados obligatorios. Diagnóstico/plan en docs/SECURITY_IMPLEMENTATION.md; migración0025 aditiva y retenciones opcionales autenticadas, exclusión cruzada SQL, consumo atómico/idempotente, expiración automática y catálogo coherente implementados localmente. No desplegados. Regresión66/66 PASS220.0s y prueba final QR/retenciones2/2 PASS15.6s. QR offline/correcciones, pagos/webhooks, MFA/passkeys, manifiestos cifrados/doble autorización y alertas avanzadas siguen pendientes: no confundir plan con implementación. Snapshot2026-11-21-security-stage1.md. Preservar todo trabajo anterior y demo.

## I1–I4 — integración desplegada (2026-11-19)
Usuario pide integrar hallazgos y personalizados; cancela WhatsApp: avisos internos + push. DESPLEGADO código a69c5bd43bc436acfd94a24763e96a3bda87e7d8, Actions44622073845 SUCCESS:65/65 pruebas y tres recorridos Chromium. Inscripción por ciudades/vehículos/disponibilidad, solicitudes inmediatas, recogida/cotizaciones/elección libre, avisos D1 y VAPID, permisos de empleados/asignaciones, planes efectivos Premium, operación sin simulador, cambios de viajes/asientos/cancelación parcial, renovación de siete días, paginación y supervisión. Migraciones0022–0024/API/web/admin verificados; health0024/D1/R2true y push=true, pagos desactivados. Remoto HTTP/Chromium PASS: assets, privados401, catálogo vacío, menús y360/390/1280 sin errores/desbordamiento, acceso a Avisos con cuenta normal. Pages SHA256 idéntico y main intacto. Guía INTEGRATED_OPERATIONS.md y snapshots2026-11-19-zz1 a zz4. No certificar recepción push en teléfono ni Google/correo real: GOOGLE_CLIENT_ID/SECRET y AUTH_EMAIL_FROM + AUTH_EMAIL o RESEND_API_KEY siguen ausentes. No WhatsApp, GPS/cobros reales ni certificación comercial.
Recuperación: metadatos nativos Time Travel comprobados remotamente; restaurador actualizado a0024 PASS local, copia privada R2 opcional preparada pero NO ejecutada remotamente. Conector no permite workflow_dispatch. Revisión automática rechazó añadir un disparador persistente por mensajes de commit por falta de autorización/restricción demostrada; propuesta retirada antes de publicar. Se conserva workflow_dispatch manual verify_restore/save_private_backup en rama Cloudflare; nunca exportar en push/PR ordinarios ni afirmar copia duradera creada.

## UX2 — paridad visual y backend entregados (2026-11-19)
Usuario exige UX/UI del demo y menú exclusivo por contexto. DESPLEGADO en Workers existentes: portada original/carrusel, buscador, barra Inicio/Explorar/Mis viajes/Seguridad/Operadores; operación únicamente con su menú. Tarjetas/detalle→checkout existente; catálogo añade solo fotografías realmente publicadas. Logo adaptado de referencia, PNG alpha/iconos192/512/favicon; identidad en Standard/Premium/cuenta/administración y favicon miniapp, sin sustituir marcas de operadoras. Código final128d5c6254620b8c889053a35bf47f902eecdf9b, Actions44456841493 SUCCESS:57/57 tests y tres flujos Chromium, API/web/admin desplegados. Remoto HTTP y navegador PASS: raíz, fotos/logo, cinco destinos, cambio/regreso de contexto,360/390/1280 sin desbordamiento/errores JS; hashes de4 assets idénticos y favicon/Apple en4 apps, marca admin ambas vistas. Backend/D1/R2/cuentas reutilizados, health0021, sin migración/infraestructura nueva ni datos ficticios; catálogo vacío y privados401. Pages SHA256 idéntico, fuentes/main intactos. Google/correo reales siguen pendientes (GOOGLE_CLIENT_ID/SECRET, AUTH_EMAIL_FROM + AUTH_EMAIL o RESEND_API_KEY); no certificar piloto físico ni recepción real. Snapshot2026-11-19-app-parity-menu.md. No reclamar equivalencia visual de cada pantalla comercial ni cambios empresariales/pagos reales.

## U2 — perfiles públicos y reputación autorizados (2026-11-19)
Usuario solicita implementar la propuesta main0e893488 e imagen de referencia («Lo hiciste? Sino hazlo»). Implementado y DESPLEGADO: perfil básico Standard y plantilla móvil Viajes/Flota/Opiniones/Acerca de; branding/R2 existentes reutilizados, fotos privadas/seleccionadas y editor Más → Perfil público. Reputación D1: cuenta verificada, reserva propia, embarque+fin,1–5 estrellas/comentario opcional, una por comprador/servicio (grupo representado por comprador), no autovaloración, respuesta/reportes y moderación owner reversible/auditada; Premium no altera estrellas. Compartidos, privados fijos y ofertas personalizadas enlazan al perfil/puntuación reales y valoración tras completar. PR5 integrado en rama Cloudflare, código final00b9565b127c1b744002fd4490faba9a81f3a1a3; Actions44432091289 SUCCESS:57/57 tests y tres flujos de navegador, API/web/admin desplegados con migración0021. Smoke remoto final HTTP/navegador PASS:health/D1/R2true, catálogo vacío, privados401 y desconocidos404, asset de ofertas actualizado y sin errores JS. Pages SHA256 idéntico. No datos sintéticos remotos ni infraestructura duplicada. Snapshot2026-11-19-public-profiles-reviews.md y OPERATOR_PUBLIC_PROFILES.md. Cuenta personal/consola/perfil separados, mismo backend/auth/D1/R2. Bloqueo externo comprobado: Google sin GOOGLE_CLIENT_ID/SECRET; correo sin AUTH_EMAIL_FROM y AUTH_EMAIL binding o RESEND_API_KEY. No certificar correo/Google reales, propietario global ni dos teléfonos físicos; proveedores locales simulados y pagos simulados explícitos. No ampliar Premium/pagos/Apple. Propuesta original main y snapshot18 conservados como históricos.

## UX1 — navegación de aplicación autorizada (2026-11-18)
Usuario actualiza main84bc16f y pide simplificar interfaz por pantallas. Implementado y DESPLEGADO: consola Standard/Premium con cinco pestañas inferiores Inicio/Viajes/Reservas/Flota/Más, secciones contextuales, vista pasajero separada, URL/recarga/Atrás, herramientas existentes sin duplicar lógica ni tocar permisos/backend.54 tests y tres navegadores CI PASS sobre código final; Alpha incluye dos operadoras, contexto público, error503/recuperación y Premium local. Smoke remoto de navegación/móvil PASS. Snapshot2026-11-18-zzzzzzzzzzz-operator-app-navigation.md. Entregado por PR4/f4fa4734, Actions44420942765 SUCCESS. Mantiene API/schema0020 y mismos recursos. Google/correo reales siguen sin configuración y no se certifican teléfonos físicos. Propuesta histórica main conservada al final. No tocar demo/Pages ni ampliar Premium/cobros.

## Correcciones restantes autorizadas — Alpha (2026-11-18)
**G ENTREGADA en Cloudflare:** PR2/badbaa5 integrado solo en rama codex/cloudflare-standard-junior como2a3df1c; Actions44415780046 SUCCESS tras54 tests + tres navegadores. Migraciones0015–0020 y API/web/admin desplegados, health0020/D1/R2true; raíz abre Standard v0.1.0 Alpha, catálogo normal vacío (QA conservado/oculto), privados401, sesiones sintéticas403. Secretos Cloudflare Actions realmente comprobados y correctos. Pages SHA256 idéntico antes/después. Remoto navegador entrada/código/admin/demo/móvil PASS; no cuentas/reservas sintéticas remotas. Snapshot2026-11-18-zzzzzzzzzz-alpha-delivery.md y ALPHA_ACCEPTANCE.md. **Bloqueo restante real:** GOOGLE_CLIENT_ID/SECRET y remitente/transporte AUTH_EMAIL_FROM + AUTH_EMAIL o RESEND_API_KEY ausentes; preflight dominios0. No correo/Google reales, primer owner ni dos teléfonos físicos certificados. No pedir otra autorización para las correcciones ya cubiertas; siguiente acción dependiente es configuración externa y piloto real. Main305cd719 solo documentación corporativa, leída/preservada, sin cambios a main/Pages ni ampliación Premium/panel corporativo.

F cerrado LOCALMENTE: código de correo6dígitos/10min/5intentos sobre A2, reenvío, contraseña pendiente scrypt y no activación antes de prueba. Migración0020 preparada; legacy/reset/cambio compatibles, sin proveedor nuevo.54/54 npm test PASS136.2s, tres navegadores Alpha/email/platform PASS con proveedores simulados. EPIPE del puente Miniflare en prueba5MB corregido probando mismo handler real directamente; límite intacto. Snapshot2026-11-18-zzzzzzzzz-alpha-email-code.md y docs/ALPHA_ACCEPTANCE.md. Siguiente G entrega mediante CI existente; comprobar secretos, migraciones/deploy y estado remoto sin tocar main/Pages. Remoto preentrega0014, Google/correo aún desactivados. No certificar Alpha ni recepción real.

E2 cerrado LOCALMENTE por prueba específica y navegador: contacto verificado/guardado opcional, puntos de encuentro, snapshots inmutables de boleto, enlace privado con retorno a sesión, inventario vivo en checkout e historiales con cursores20/100. Migración0019 preparada, no remota. journey.test PASS y Alpha Chromium completo PASS24.5s; regresión total51/51 PASS119.6s. Snapshot2026-11-18-zzzzzzzz-alpha-journey.md. Continúa F código de correo sobre A2 existente.
E1 cerrado LOCALMENTE: lector de cámara Standard adaptado del demo a D1, BarcodeDetector + jsQR1.4.0 local como fallback (MIT), selección de servicio y ventana inicial±120min, validación atómica de titularidad/vigencia/estado/uso único. Boleto muestra EMBARCADO, fecha y QR utilizado; polling privado no cambia la pantalla al navegar ni reconstruye QR sin cambios. Permisos de seguimiento corregidos para cookies normales. 50 tests PASS y Alpha Chromium completo PASS con decodificación real de píxeles QR sobre vídeo simulado, primer embarque, segundo rechazo, liberación de cámara, recarga y sesión nueva; hardware físico/Google real aún no certificados. Snapshot2026-11-18-zzzzzzz-alpha-boarding.md. Continúa E2 contacto/puntos de encuentro/historial y luego F código de correo; sin volver a pedir autorización.
Hito D cerrado LOCALMENTE después de C: perfil básico editable, conductores/licencias, ficha de vehículo con placa/marca/año/color/capacidad y documentos privados R2; revisión manual en panel existente. Cuenta Alpha nueva pendiente; correo/Google no autoriza viajes. CAS/idempotencia, aislamiento, guardias SQL de publicación/venta/vigencia y protección de placa/cupos reservados. Solo el correo preautorizado verificado por Google puede recibir primera autoridad global cuando está vacía. Migración0018 preparada, no remota. 49 tests y Chromium Alpha completo con expediente → revisión admin → publicación, más email-local/platform-local PASS. Política documental es lista de revisión del piloto, no certificación normativa. Snapshot2026-11-18-zzzzzz-alpha-onboarding.md. Siguiente E: cámara, boleto/embarque, datos del viaje/contacto e historial; después F correo por código/entrega. Permanece autorización general para continuar sin pedir permiso por cada corrección.
El usuario autorizó expresamente comenzar todas las correcciones de la auditoría; no volver a solicitar aprobación por cada mejora Standard. Demo/Pages intactos, Premium sin ampliación, pagos simulados, Apple posterior. Hito C local cerrado: catálogo D1 con filtros reales de origen/destino/fecha UTC−5/tipo/plazas, sin salidas agotadas; migración0017 marca datos anteriores qa y los conserva fuera del catálogo normal, sin heurísticas por nombres. Cuenta verificada normal crea publicaciones alpha; QA solo en runtime explícito. Elegibilidad se revalida también al reservar compartido/privado/seleccionar oferta. Cloudflare raíz preparada para abrir Standard; demo copiado en /demo/ y SW del demo no intercepta apps privadas. 48 tests y alpha-local Chromium PASS (búsqueda vacía y positiva incluidas). NO desplegado ni migrado remotamente; remoto continúa0014, Google/correo desactivados. Snapshot2026-11-18-zzzzz-alpha-catalog.md. Próximos hitos: D perfil/fleet/conductores/documentos/revisión; E cámara/embarque/boleto/historia; F correo por código y regresión/entrega con bloqueos externos explícitos.

## Alpha — cambio de alcance y acceso de compra (2026-11-18)
Segundo hito completado LOCALMENTE: programación recurrente Standard por ruta/vehículo, días, horarios y vigencia; 90 días/90 salidas por operación, zona America/Guayaquil explícita. Se materializan salidas D1 ordinarias con inventario independiente y slots compartidos con privados/mantenimiento. Vista previa sin escrituras, publicación atómica/idempotente, cancelación individual existente; detener retira futuras sin reservas y conserva las reservadas. Migración0016 preparada, NO aplicada remotamente. Regresión final 46/46 PASS; Chromium alpha-local (Google SIMULADO, operador → 3 salidas → pasajero → reserva → sesión nueva/mismo boleto → cancelación de otra fecha), email-local y platform-local PASS. Snapshot docs/snapshots/2026-11-18-zzzz-standard-recurring.md y guía docs/STANDARD_RECURRING.md. No despliegue ni certificación Alpha; siguen pendientes la activación real Google/correo y los demás hallazgos de auditoría. keep_vars conserva configuración externa OAuth/correo en despliegues futuros; ALLOW_DEVELOPMENT_AUTH=false sigue explícito.
La auditoría solicitada se cerró sin cambios. Después el usuario autorizó implementar cuenta verificada obligatoria al reservar (reemplaza invitado/cuenta opcional), Google como primer proveedor social y viajes recurrentes como función básica de Standard. Buscar y consultar sigue siendo público; Apple queda posterior. Premium se conserva sin ampliarlo y Pages/demo son intocables. No se autoriza declarar la Alpha completa por estos cambios.
Primer hito implementado y probado LOCALMENTE: reutilización de A1/A2, regreso al checkout seleccionado, vinculación explícita Google/cuenta existente, correo Google verificado obligatorio y sesiones verificadas para operaciones privadas. Acceso sintético únicamente con ALLOW_DEVELOPMENT_AUTH=true en QA; configuración normal false, sin borrar datos previos. Migración aditiva0015 preparada, NO aplicada remotamente. 41 pruebas npm test PASS al cierre de ese hito y email-local.e2e PASS con buzón simulado. Google y correo REALES siguen bloqueados: GET actual config google=false/email=false, faltan credenciales OAuth Google y remitente/transporte. No hubo deploy, push, commit ni modificación de datos remotos. Evidencia en docs/snapshots/2026-11-18-zzz-alpha-verified-checkout.md. La recurrencia se cerró después, como se indica arriba.

## Acceso A2 — correo y contraseña (2026-11-18, decisión vigente)
Usuario detiene el alta por UUID y rechaza pasos de IDs/claves de desarrollo: pide registro por correo, confirmación, contraseña, cambio y recuperación normales. NO ejecutar el bootstrap del UUID enviado antes ni volver a pedirlo. Se implementan formularios normales en /account/ y host admin, cookies revocables, enlaces temporales y hashing scrypt; permiso inicial ligado al correo ya autorizado únicamente tras verificación real. IDs y claves retirados de UI normal; QA explícito ?dev=1 conserva compatibilidad de datos. Código37ae4b27d1071a5584e7ad67242cfe1828525601, Actions44352814016 SUCCESS:39 tests locales/CI PASS y API/web/admin desplegados. Navegador local con buzón SIMULADO PASS; navegador remoto correo/contraseña/noIDs/401 y regresión PWA/demo PASS. BLOQUEO REAL: /auth/config email=false; faltan remitente/transporte de correo; preflight cuenta Cloudflare confirma zonesReadable=true, zoneCount=0. No se envió correo real ni se activó cuenta/rol del propietario. Se preguntó solo si tiene dominio propio para habilitar los envíos, no IDs ni claves. Guía docs/EMAIL_PASSWORD_ACCESS.md y snapshot2026-11-18-zz-email-password-a2.md. La configuración de envío debe verificarse antes de afirmar que el usuario puede recibir confirmaciones.

## Decisión vigente — Premium autorizado antes de revisión Senior
El usuario solicitó explícitamente posponer la revisión Senior e iniciar Premium empresarial después de J1–J8. Se conserva Standard y ambos demos; misma identidad/backend/tenant, ruta Premium separada, sin pagos reales. Primer hito P1: habilitación Premium de desarrollo verificada por servidor, flota/kilometraje/mantenimiento con calendario exclusivo. Plan y aceptación en docs/PREMIUM_ROADMAP.md. Esta decisión reemplaza solo la dependencia de revisión Senior previa, no los controles mínimos ni la revisión comercial posterior.

## Estado histórico G1 — entrada publicada; acceso reemplazado por A2
Usuario solicita tercera interfaz propia, independiente por subdominio sobre la misma plataforma. Se implementa rutasec-admin-dev.drbrownlabs.workers.dev: directorio global, planes/fechas de referencia, cuotas/pagos manuales/saldos/anulaciones/auditoría. ACL platform_admins independiente; ningún owner/admin de operadora recibe acceso global. Sin cobros ni suspensión automática. El flujo G1 pedía UUID; quedó cancelado expresamente por el usuario en A2. La autorización vigente usa correo verificado, sin pasos técnicos. No asignar cuentas QA. Cuenta principal muestra ID y copia explícita. Guía docs/PLATFORM_ADMIN.md; snapshot2026-11-18-platform-admin-g1.md. Backend g1-platform-admin-v1/schema0013 y fachada publicados: entrega2844fab78c47bf348ac84599c5590917dce820cb, Actions44242242297 SUCCESS,36 tests locales/CI. Chromium CRUD privilegiado probado LOCAL con tres perfiles; remoto prueba hostname/CSP/no-store, ID de cuenta y rechazos401/403 PASS. Regresiones frontend/Standard/Premium/identity PASS. Bootstrap y restore se omitieron en G1; la solicitud asíncrona de ID quedó cancelada y no debe repetirse. La primera autoridad queda pendiente de confirmación de correo real en A2. Guía/snapshot final docs/snapshots/2026-11-18-z-platform-admin-g1-verified.md. Main documental86d3750 se incorporó a la rama, sin escribir main ni modificar demo.

## Estado vigente — Premium P1–P6 funcional de desarrollo, 2026-11-17
Completados P2 equipo/sucursales/roles, P3 operaciones/analítica, P4 costos/documentos internos no fiscales, P5 miniapps de marca con logo/portada R2 y reservas directas Standard, P6 PWA/offline/reintentos/integridad SQL/regresión. Misma cuenta/backend/tenant/flota, sin despliegues por empresa. Código3036871f4469b11c30cefa791e4789b7b08fc7e3, Actions44197152730 SUCCESS,31 tests CI y12 suites reales PASS. Schema0012, backend p6-premium-complete-dev-v1. Últimos restore/tenant fixes verificados tras deploy; concurrencia PR separada de deploy para no cancelar entregas pendientes. Main fa2c7df y demo originales intactos, PR1 sin merge. Sin pagos reales/upgrades/exportaciones nuevas.
URLs: /premium/ gestión, /account/ cuenta común, /miniapp/?operator=UUID perfil publicado sobre https://rutasec-web-dev.drbrownlabs.workers.dev. Handoff docs/PREMIUM_HANDOFF.md; evidencia docs/snapshots/2026-11-17-premium-p6.md. Google preparado pero NO activo: Worker rutasec-api-dev carece de GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET (endpoint readiness confirmado). No son secretos de Cloudflare Actions, que funcionan. Guía exacta docs/IDENTITY_AND_APPS.md. Requiere configurar cliente OAuth Google y probar callback real; Apple posterior. Accesos dev conservados, revisión Senior/comercial/pagos reales y hardware físico pendientes. No presentar las sesiones sintéticas de pruebas como login Google real.

## Identidad A1 — preparada, activación Google bloqueada
Cuenta /account/ unificada, OAuth Code+PKCE/state/nonce y verificación criptográfica JWT, enlace explícito al acceso dev, cookie revocable/CSRF integrados en Standard/Premium. 28 tests PASS con proveedor simulado y navegador cookie dev PASS. Remoto783a235329552d8b6f2e45a309a6d52c73bbee29, Actions44195257116 SUCCESS, schema0011. Google real NO activado: config remoto google=false; faltan credenciales OAuth completas del proyecto Google (no son CLOUDFLARE_API_TOKEN). Guía docs/IDENTITY_AND_APPS.md y snapshot2026-11-17-identity-a1.md. Apple pendiente. P6 continúa en tareas independientes.

## Avance Premium P5 — verificado
Miniapp configurable por tenant, logo/portada R2, manifest público/gestión y reservas directas sobre Standard. 27 tests y Chromium PASS; remoto86e359693c8c03d77419e48d4d4b1b8a2a8302b1, Actions44193804300 SUCCESS, schema0010. P6 pendiente; primero preparar A1 Google solicitado. Arquitectura/configuración en docs/IDENTITY_AND_APPS.md. Snapshot2026-11-17-premium-p5.md.

## Avance Premium P4 — verificado
Costos internos/comprobantes privados no fiscales y totales simulados por período. 26 tests y navegador PASS, remotod7e8a69ba667962585c6e185b6b10142f98dc5fb, Actions44192966311 SUCCESS, schema0009. P5 siguiente; pagos reales no activados. Snapshot2026-11-17-premium-p4.md.

## Avance Premium P3 — verificado
Analítica/operaciones D1 por tenant y período UTC, ocupación/calendario/alertas DEMO/historia. 25 tests y navegador PASS. Remoto5e7e8bfa3b2a7298bbb1226f2a60757005fee287, Actions44192310539 SUCCESS. P4 siguiente; snapshot2026-11-17-premium-p3.md.

## Avance Premium P2 — verificado 2026-11-17
Equipo/sucursales/invitaciones hash24h de un uso, roles owner/admin/dispatcher/driver, asignaciones y revocación real implementados. 24 tests PASS y Chromium con dos sesiones PASS; remoto5185e363daa04f1c17587fa112a9c556747e3a04, Actions44191748312 SUCCESS. Schema0008. Snapshot2026-11-17-premium-p2.md. Usuario autoriza terminar P2–P6 autónomamente y solicita login común Google para pasajeros/operadoras y aplicación instalable por empresa. Preparar OAuth sin fingir credenciales; Apple posterior sujeto a configuración. Sin pagos reales ni modificación demo.

## Estado previo Premium — P1 verificado
Flota/kilometraje/mantenimiento funcionales en https://rutasec-web-dev.drbrownlabs.workers.dev/premium/. Mismo acceso Standard y operadora, entitlement premium_dev gratuito explícito y validado por servidor. Calendario compartido: mantenimiento bloquea servicios Standard; cierres liberan horario. D1 schema0007, backend p1-premium-fleet-v1, remoto57666efb0b61e1cd42ce1945c41f8d030f96b7bd, CI43916778658 SUCCESS. 23 tests PASS; Chromium real Premium, demo independiente y Standard PASS, dos identidades/persistencia/conflictos/calendario y móvil. Pages/main intactos; sin pagos reales, exportaciones ni cambios de plan. Snapshot docs/snapshots/2026-11-16-premium-p1.md. Siguiente P2 personal/sucursales/roles, aún pendiente; revisión Senior pospuesta.

## Estado actual Junior — verificado funcionalmente en desarrollo
J1–J8 completados en su alcance funcional de desarrollo, con evidencia por fase. Standard: `https://rutasec-web-dev.drbrownlabs.workers.dev/standard/`; paridad demo independiente en raíz. Backend j7-operations-v1/schema0006, Workers+D1+R2. Código remoto `bb968c2cf81557a8f7f51c82bba18ce02d931aa8`, CI `43908026442` SUCCESS, ambos secretos Actions correctos. 22 tests de integración/local/CI y cinco suites de navegador reales aprobadas, incluida concurrencia, tres identidades, QR/operación/SOS, 360/390/1280px, PWA offline y caché privada excluida. GitHub Pages/main siguen en fa2c7df, sin cambios a demo ni su ledger. No volver a pedir token sin error concreto.

No es producción comercial: capacidades dev/autoregistro de operadoras, pagos/avisos/SOS/GPS simulados, sin reputación inventada, hardware físico e integraciones comerciales no certificados. Respaldo actual comprobado tras autorización explícita del usuario para D1 → runner GitHub → SQLite temporal: run43911145328 SUCCESS, 29 tablas, integridad/FK/asientos/horarios correctos, dump temporal eliminado, sin artefactos ni registros publicados. No se creó copia duradera. El rechazo anterior de exportación quedó resuelto con esa autorización; no se eludió ni se trasladó a otro destino. Futuras comprobaciones solo manuales/opt-in. Evidencia: `docs/snapshots/2026-11-16-j8-z-authorized-restore-verified.md`. Handoff: `docs/JUNIOR_HANDOFF.md`. Orden actualizado por el usuario: comenzar Premium P1; revisión Senior pospuesta, pagos reales fuera de alcance.

## Historial de estados (superado por el estado actual)
Estado vigente: J1–J7 verificadas en desarrollo. J7 remoto1078771f5bb02e546f855ee852a6edaae89da585, CI43904913699 SUCCESS, schema0006. Manifiestos/QR de uso único, grupos, estados, historial y seguimiento público persistente con permisos/SOS DEMO comprobados en tres sesiones, incluso sin controlador. Simulador de referencia Cuenca–Guayaquil explícito, no GPS ni ruta contratada. J8 regresión/handoff pendiente. Snapshot `2026-11-16-j7-verified.md`.

Estado vigente: J1–J6 verificadas en desarrollo. Mercado personalizado competitivo separado de privados fijos/compartidos. Remoto 49a73f8da268ed45f6255df224a39c5e41d51fe9, CI43901684034 SUCCESS, schema0005. Browser real con tres contextos y dos operadoras: ofertas conforme llegan, elección de la segunda, persistencia, carrera200/409 y revalidación de calendario: PASS. Alertas solo in-app DEMO, perfiles básicos sin valoraciones inventadas. J7 siguiente. Snapshot `2026-11-16-j6-verified.md`.

Estado vigente: J1–J5 verificadas en desarrollo. J5 remoto be140f3936a4301690f1ad9fecb20cdee9f35e90, Actions 43899002313 SUCCESS, schema0004. Privado fijo por vehículo/horario propio, tarifa servidor, exclusión horaria y cancelación probados; no consume plazas compartidas. Duración publicada por operadora, no manipulable por pasajero. Próximo J6 competitivo. Snapshot `2026-11-16-j5-verified.md`.

Estado vigente: J1–J4 verificadas en desarrollo. J4 remoto `81465be44615c079008f98dd00e5dd0a35dd793f`, CI `43897933219` SUCCESS; D1 schema0003, reserva compartida atómica/pago simulado, QR, cancelación e idempotencia probados en navegador y carrera real contra D1. J5 es siguiente. Snapshot `2026-11-16-j4-verified.md`. No hay cobros reales ni cuentas comerciales verificadas.

Estado Junior vigente: J1–J3 verificadas en desarrollo. Standard independiente en `/standard/`; backend `j3-catalog-v1`, schema `0002_standard`. CI `43896653022` SUCCESS, commit remoto `93ac2abda89aa7e7878c0071cd8135265ccc511a`. Catálogo D1 y controles 401/403 comprobados en dos sesiones. Sesiones por capacidades de desarrollo (no registro comercial ni recuperación por correo). J4 es la siguiente tarea. Ver snapshot `2026-11-16-j3-verified.md`; las referencias anteriores a D1 solo-health son históricas.

Estado vigente: J1/J2 de infraestructura y paridad verificadas. Actions push `43887602307` desplegó commit remoto `28d892b9dcf4a586279d2dd5d9163a9cfcdd3494` con ambos secretos correctos. Regresión completa repetida con catálogo demorado: aprobada, incluidos boleto, dos sesiones, mapa, SOS y PWA offline; demo intacto. Los bloqueos de secretos descritos abajo son históricos y resueltos. J3 es la siguiente fase: backend relacional Standard y catálogo, aún no implementados. Ver `docs/snapshots/2026-11-16-j2-verified.md`.

Verificación actual de J2 (logs GitHub Actions 2026-11-16): run `43882962379`, commit remoto `ec7b960fd107c4a9961a39ecf7962f2dd9613914`. Job verify aprobado; deploy bloqueado únicamente por `Missing CLOUDFLARE_API_TOKEN secret`. El nuevo preflight valida de forma independiente que `CLOUDFLARE_ACCOUNT_ID` sí está configurado y coincide exactamente con la cuenta RutasEC. No volver a pedir configurar ambos secretos: falta solo disponibilizar el token a Actions. J2 sigue en curso, sin nuevo despliegue por CI. Detalles: `docs/snapshots/2026-11-16-j2-actions-secrets-recheck.md`. Los bloqueos de dos variables vacías mencionados más abajo son históricos.

Verificación 2026-11-14 en Codex Cloud: J1 de infraestructura verificada tras habilitar acceso y R2. Worker `https://rutasec-api-dev.drbrownlabs.workers.dev/health`, D1 `rutasec-dev`, bucket `rutasec-dev-files`; esquema 0001 aplicado, persistencia D1/R2 y rollback de fuente probados. Endpoint de salud únicamente: NO es todavía API funcional Standard ni cierre de toda la Fase 1 comercial; APIs por implementar en J3–J7. Demo intacto. Evidencia: `docs/snapshots/2026-11-14-j1-infrastructure-deployed.md`. El bloqueo de credenciales del snapshot anterior quedó resuelto. Sin secretos en repositorio.

J2 en curso: frontend Static Assets desplegado en `https://rutasec-web-dev.drbrownlabs.workers.dev/`, con paridad demo en bucket exclusivo `rutasec-parity-dev-files`, conexión al health D1 por service binding `/standard-api/health`, PWA/API aisladas y rollback Static Assets observado. Regresión Chromium con dos sesiones aprobada; 19 pruebas locales aprobadas. Pendiente verificar despliegue desde GitHub Actions y sus secretos de entorno antes de cerrar J2 y avanzar a J3. Ver `docs/snapshots/2026-11-14-j2-static-assets-staging.md`. La raíz sigue siendo demostración R2, no reservas D1 Standard funcionales.

Bloqueo externo J2 confirmado en GitHub Actions run `43596575209`: job verify aprobado; deploy falló en Check required credentials con `Missing CLOUDFLARE_API_TOKEN secret`, ambas variables Cloudflare vacías. Publicado en rama `codex/cloudflare-standard-junior`, commit remoto `9f520dde453ba814b94bed619c7edf0ecee31be7`, PR borrador https://github.com/inmersoxr/Trasporte_interprovincial/pull/1. Falta administrador configurar secretos GitHub y reejecutar CI; herramientas actuales no administran Actions secrets. No avanzar J3–J8 hasta cierre J2. Evidencia y pasos exactos en `docs/snapshots/2026-11-14-j2-z-ci-credentials-blocked.md`.

Fuente de verdad documental para agentes y desarrolladores. Leer estado actual y snapshot más reciente antes de modificar código. Snapshot inicial: `docs/snapshots/2026-11-13-project-baseline.md`.

## Identidad y estado
RutasEC / Conecta Ecuador: plataforma web/PWA de transporte interciudad e interprovincial en Ecuador, marketplace de pasajeros, operadoras y conductores. Proyecto aprobado para iniciar transición de demostración a producto comercial el 2026-11-13. NO confundir aprobación del proyecto con despliegue comercial, certificación de pagos ni validación de backend productivo.

Repositorio: https://github.com/inmersoxr/Trasporte_interprovincial (nombre exacto, incluida ortografía).
Frontend: https://inmersoxr.github.io/Trasporte_interprovincial/
API demo: https://rutasec-viajes-sync.cebx3001.chatgpt.site
Rama principal: main. GitHub Pages publica sitio estático. Worker Cloudflare y R2 requieren despliegue independiente; commit en GitHub NO equivale a backend desplegado.

## Producto y tres modalidades — decisiones
1. **Compartido por salida publicada**: operadora publica origen, destino, fecha/hora, vehículo, precio por asiento y capacidad; pasajero busca, elige asiento numerado, paga y recibe boleto QR. En la DEMO no hay reservas pendientes: asiento ocupado solo tras pago simulado confirmado. En PRODUCCIÓN, definir retención técnica breve y transaccional durante procesamiento para impedir cobro de último asiento a dos compradores; retención no equivale a venta. Garantizar idempotencia y unicidad por salida/asiento.
2. **Privado en ruta publicada con tarifa fija**: desde resultados pestañas Compartido / Privado; elegir vehículo completo (auto, SUV, van), fecha y hora propias, sin depender de hora de una salida compartida; precio publicado, NO cotización, NO ocupa asientos compartidos. Endpoint demo `POST /api/private-route-bookings`. Revisar diseño de catálogo independiente de salidas fechadas antes de producción.
3. **Servicio privado personalizado**: CTA independiente en inicio, rutas especiales, turismo, varias paradas/días, vehículo a disposición; mercado de ofertas competitivo bajo demanda: pasajero solicita origen/destino, hora inmediata o programada, pasajeros y requisitos; operadores disponibles/habilitados reciben alertas y proponen sus propios precios, vehículo y condiciones. Varias ofertas pueden coexistir; NO gana automáticamente el primero. El pasajero compara precio, perfil, reputación, fotos, comentarios y vehículo, y elige libremente. Antes de confirmar, revalidar disponibilidad del operador. Sin cobro real en esta fase. Pantalla existente `private-request` debe evolucionar sin romperse. No confundir con modalidad 2.

## Experiencia / módulos
Web móvil primero, PWA instalable; buscador por ciudades, fecha, personas; filtros auto/van/SUV; perfiles de operadoras, panel operador, flota, reservas, ventas, abordajes, boletos QR, WhatsApp preparado, seguridad/SOS, centro de operaciones y seguimiento de viaje compartible. Diferenciación Standard/Premium: perfiles básicos frente a perfiles enriquecidos, fotografías, valoraciones, comentarios y capacidades de reputación/comunidad. Verificar alcance realmente implementado antes de asumir funcionalidades terminadas. No destruir UI aprobada ni funcionalidades existentes durante migración.
Seguimiento demo Cuenca–Guayaquil con Leaflet/OSM, geometría versionada, simulador de reloj servidor, polling ~1,8s y render local. Enlaces de seguimiento SIN CADUCIDAD 24h, incluidos registros históricos. Distintos permisos para controlador, observador y operaciones; SOS es simulado, no contacto real con emergencias. En producción sustituir simulador por proveedor GPS autorizado, con permisos, seguridad y optimización de tráfico. Evitar polling excesivo.

## Arquitectura actual verificada en código/documentación
Frontend sin build: `index.html`, `app.js`, `bookings.mjs`, `bookings.css`, `institution.mjs`, `trip-live.mjs`, `sw.js`, `assets/`. Versionar caché PWA al cambiar assets.
Backend demo: `sync-service/worker.mjs` + `sync-service/bookings.mjs` + `sync-service/institution.mjs`, bundler `sync-service/build.mjs` produce `sync-service/out/worker.mjs`; R2 binding `BUCKET`. Núcleo compartido `shared/trip-core.mjs`, `shared/route.json`, `shared/live-config.mjs`. R2 almacena ledger de marketplace `marketplace/demo-v1.json` y viajes `trips/<id>.json`, escrituras condicionales e idempotencia demo. NO es base de datos comercial; ledger monolítico tiene límite de 2500 reservas y contención. No migrar producción sin modelo relacional.
Consultar `README.md`, `LIVE-DEMO.md`, `BOOKINGS-DEMO.md` y tests existentes.

## Arquitectura objetivo propuesta — NO desplegada ni decisión irreversible
Mantener frontend/PWA, Cloudflare Workers como API, Cloudflare D1 (SQLite) como primera opción para datos relacionales, R2 para archivos, secretos en Cloudflare, autenticación y autorización por roles, registro/auditoría, backups, métricas, control de concurrencia e idempotencia. Evaluar límites reales antes de escalar. No introducir Kubernetes, VPS, microservicios o Supabase sin motivo económico/técnico. Diseñar migración gradual sin perder registros ni URLs. Separar entorno demo y producción, secretos, usuarios y pagos. Seguridad, protección de datos y obligaciones comerciales/transportistas de Ecuador pendientes de validación.
Entidades candidatas: users, operators, drivers, vehicles, route_offers, departures, seats, bookings, booking_seats, payments, payment_events, refunds, settlements, payouts, private_requests, reviews, audit_events, tracking_sessions. Modelo final pendiente.

## Pagos — decisiones y hallazgos a 2026-11-13
**PRIORIDAD ABSOLUTA: minimizar costo TOTAL** (porcentaje + cargo fijo + IVA + inscripción + mensualidad/mínimos + retiro/dispersión + contracargos + operación), manteniendo seguridad y confiabilidad. Split payment es DESEABLE pero NO requisito: RutasEC puede recaudar y liquidar manual o periódicamente a operadoras si el contrato del proveedor y obligaciones regulatorias lo permiten. No sesgar selección por split. Comparar tarjetas crédito/débito por separado y boletos de USD 10, 15, 20, 30; investigar fuentes oficiales y terceros y solicitar ofertas contractuales; NO tratar cifras históricas o de comparadores como tarifas vigentes.

**Kushki**: candidato para tarjetas, eventualmente transferencias; tarifa referencial externa 2,95% + USD 0,25 por operación, NO confirmada contractualmente. Condiciones generales contemplan mínimos mensuales negociables; se encontraron referencias históricas de USD 250 y condiciones generales con USD 1000; NO afirmar que se aplican a RutasEC. Afiliación y mínimos requieren propuesta escrita. No obligar a usar Kushki para transferencias.
**Datafast Dataweb**: cobro web sin datáfono; distinto de Datalink. Referencias externas históricas para Dataweb: USD 80 configuración, USD 12/mes, USD 0,20/operación más comisión del banco adquirente. Referencias históricas de comisiones: débito 2%, crédito 4,02%; NO garantizadas para 2026. Datalink también publica cargos pero NO mezclar productos. Comprobar costos actuales Dataweb/adquirente. Los USD 0,20 afectan boletos pequeños.
**Nuvei/Paymentez**: referencia externa 2,9% + USD 0,30; **PlacetoPay**: referencia externa 2,49% + USD 0,40; no son ofertas verificadas. **PayPhone**: referencia pública 5% + IVA sobre comisión; percibido caro; no priorizar salvo mejora comercial.
**Deuna**: opción DIRECTA para cobros de transferencias/billetera, separada de pasarela de tarjetas; referencia comercial 2% (verificar condiciones). Enlace de cobro abre Deuna en el mismo teléfono, sin escanear QR; QR interoperable con algunas apps de otros bancos/cooperativas NO implica enlace universal entre bancos. API/webhooks y elegibilidad comercial deben confirmarse en contrato/documentación de integración. No forzar QR en mismo dispositivo; ofrecer enlace/deep link cuando sea compatible, y alternativas de transferencia bancaria. Pago manual a cuenta bancaria también posible, pero comprobante no prueba abono: confirmación bancaria antes de emitir boleto. Enlace de pago puede expirar sin que expire boleto/seguimiento.
No se ha contratado proveedor ni activado cobro real. Diseñar interfaz de proveedores de pago desacoplada y ledger de conciliación; webhooks verificados, no confiar en frontend para confirmar.

## Migración — orden de trabajo
1. Auditoría código/repositorio, rutas, endpoints, frontend y Worker realmente desplegado; pruebas y fallos existentes. Distinguir implementación GitHub de despliegue Cloudflare.
2. Congelar snapshot de referencia y contratos funcionales; preservar demo y datos R2.
3. Diseñar D1, migración idempotente de ledger R2, roles/autenticación, inventario transaccional, separación de ofertas privadas vs salidas compartidas.
4. Integrar proveedor de tarjetas y Deuna/transferencias según costos comerciales confirmados; sandbox primero, conciliación y liquidaciones.
5. Integrar operaciones reales, GPS, notificaciones, reputación, Standard/Premium y controles de privacidad.
6. Pruebas automatizadas, concurrencia entre dispositivos, carga, seguridad, backups, rollback y piloto progresivo.
No afirmar completado lo que no se ha verificado. Cambios de backend requieren despliegue Cloudflare explícito. Nunca usar pagos reales o datos personales reales en demo pública.

## Reglas para agentes / persistencia
Antes de trabajar leer este archivo y snapshot más reciente en `docs/snapshots/`; consultar archivos fuente y tests, no confiar solo en narrativa. Registrar decisiones nuevas y evidencias, sin inventar estados. Cada hito crear snapshot fechado con commit base, estado verificado/no verificado, cambios, riesgos, decisiones y siguiente paso. No sobrescribir snapshots históricos. Actualizar esta memoria si cambia arquitectura/negocio; no incluir credenciales, tokens ni datos personales. Preservar decisiones de producto y evitar regresiones. 

## Decisión 2026-11-14 — despacho competitivo de viajes personalizados
No implementar adjudicación por orden de llegada ni aceptación automática. Estados sugeridos: requested → broadcasting → receiving_offers → selected → operator_confirmed → booked, con cancelación/expiración. Notificaciones a operadores elegibles y disponibles; precio y condiciones definidos por cada operador. Respuesta múltiple, elección por pasajero apoyada en perfil/reputación. Definir plazos, cobertura, reglas de edición/retiro y protección contra spam durante implementación. Mantener pagos simulados hasta fase final del roadmap.

## Decisión 2026-11-14 — visualización de ofertas en tiempo real
Las propuestas de operadores para viajes personalizados aparecen al pasajero **conforme llegan**, sin esperar ventana de cierre ni reunir un lote. Cada nueva oferta se incorpora inmediatamente a la lista y se puede comparar con las anteriores. El pasajero puede seleccionar cualquier oferta vigente; no existe prioridad automática para el primero. Actualizar mediante eventos en tiempo real o polling razonable con fallback, mostrando estados de conexión y disponibilidad. Revalidar oferta y disponibilidad al confirmar para evitar adjudicaciones duplicadas. Pagos continúan simulados hasta la última fase.

## Decisión 2026-11-14 — SaaS multioperadora y miniapps Premium
RutasEC es simultáneamente marketplace de transporte y SaaS de gestión para cada operadora. Toda operadora tiene perfil público propio tipo Facebook Page y consola privada de administración/operaciones: rutas, vehículos, conductores, reservas, pasajeros, salidas, seguimiento y resultados, con acceso seguro por miembros/roles. Standard: perfil limitado y herramientas operativas esenciales. Premium: perfil y miniapp personalizables (marca, portada, galerías, secciones, contenidos, promociones, enlaces directos), herramientas avanzadas de gestión y analítica; NO retirar las funciones básicas indispensables a Standard. Cada miniapp es una vista configurable sobre el MISMO backend multi-tenant, no una aplicación separada ni despliegue individual. Un enlace público específico por operadora permite reservar directamente y también participar en marketplace general. Separar datos por operator_id y aplicar autorización por tenant en backend, no solo frontend. Entitlements/planes verificables desde servidor, con configuración de diseño y módulos, sin bifurcar código. Plan de precios SaaS y límites precisos pendientes de definición; pagos reales solo en fase final.

## Decisión 2026-11-14 — desarrollo secuencial Standard primero, Premium aparte
Prioridad de ejecución obligatoria: terminar y verificar Standard antes de iniciar desarrollo funcional de Premium. Standard cubre marketplace, registro/roles básicos, perfiles básicos de operadora, publicación de rutas y salidas, reservas compartidas con asientos, privado fijo, personalizado competitivo con ofertas conforme llegan, boletos QR, embarque y administración comercial básica. Pasarela de pagos sigue al FINAL de la ejecución prevista y no debe bloquear pruebas con pagos simulados.
Premium se construirá posteriormente como producto SaaS empresarial modular SEPARADO (centro de operaciones, flota, mantenimiento, personal, sucursales, finanzas/facturación, roles avanzados, miniapps/perfiles personalizables), compartiendo identidades y datos comunes sin duplicar backend. Las pantallas Premium actuales son DEMO y deben conservarse sin confundirlas con módulos funcionales ni bloquear Standard. No implementar módulos Premium en la fase Standard. Una vez completado Standard, planificar y ejecutar Premium como segunda etapa con su propio roadmap y criterios de aceptación. Esta decisión reemplaza cualquier orden anterior que mezclaba funciones Premium con el desarrollo inicial de Standard.

## Regla innegociable 2026-11-14 — preservar demo funcional
NO cambiar, retirar, desactivar, romper ni reemplazar el demo público actual al desarrollar Standard ni al posponer Premium. Mantener operativos todos los flujos existentes, incluyendo simulaciones, mapas, paneles Premium demostrativos, navegación, selección de planes, datos ficticios, reservas y seguimiento de prueba. Desarrollar Standard real de forma compatible/aislada, con feature flags o rutas separadas cuando corresponda, sin sustituir demo por implementaciones incompletas. Antes de desplegar verificar regresión de todos los flujos demo y contar con rollback. Premium se desarrolla posteriormente como SaaS separado; su demo actual permanece disponible y funcional durante todas las fases. Esta regla prevalece sobre cualquier indicación previa que pudiera implicar retirar o alterar el demo.

## Decisión 2026-11-14 — frontend Cloudflare sin afectar demo GitHub Pages
Se incorpora al roadmap una fase transversal de infraestructura: después de verificar el backend de desarrollo, desplegar una COPIA independiente del frontend/PWA con Cloudflare Workers Static Assets y builds desde el mismo repositorio GitHub; usar Cloudflare Workers+D1+R2 para la nueva aplicación Standard. Auditar rutas, manifest, service worker, caché, API, CORS y enlaces antes de desplegar; staging, pruebas de regresión, paridad de demo y rollback obligatorios. Mantener la URL GitHub Pages actual y todas sus funciones Standard/Premium de demostración INTACTAS, sin redirigirla ni reemplazarla. La URL Cloudflare será entorno independiente para desarrollo/piloto Standard tras validación; no se ha desplegado en Cloudflare por el mero hecho de actualizar el plan. Referencia: docs/ROADMAP.md, sección «Fase transversal de infraestructura — frontend en Cloudflare».


## Snapshot 2026-11-18 — onboarding Standard y continuidad Codex
Se documentó el estado inspeccionado del repositorio, el registro progresivo de operadores/conductores/vehículos (incluyendo placas, documentación, aprobación y aislamiento multi-tenant) y el handoff secuencial en `docs/snapshots/2026-11-18-standard-onboarding-codex-handoff.md`. Este documento es una especificación para J3, NO prueba de implementación, despliegue ni validación normativa. Prioridad vigente: verificar J1 Cloudflare antes de J2/J3; Standard primero, Premium empresarial después; preservar íntegra la demo GitHub Pages y el backend R2 demo. La incidencia Android/Chrome en un dispositivo permanece sin causa raíz confirmada.


Nota de continuidad G1: este bloque se conserva del main86d3750 documental, basado en inspección de código demo. Los estados verificados de Cloudflare y autorizaciones directas del usuario descritos arriba prevalecen para desarrollo actual. El onboarding legal/documental detallado es especificación pendiente y no se presenta como comercialmente implementado. No reiniciar fases ya verificadas ni revertir Premium/admin autorizado.

## Decisión 2026-11-18 — RutasEC Admin / centro de operaciones corporativo
Se aprueba conceptualmente una **tercera interfaz administrativa interna de RutasEC**, separada del portal de pasajeros y de los paneles de operadoras Standard/Premium. Reutiliza el backend y las capacidades operativas compartidas, pero con autorización corporativa global, auditada y distinta de las membresías de operadoras. Módulos: dashboard total de operadoras, viajes, reservas e ingresos; altas/verificación y planes; supervisión de operaciones, cupos, QR y seguimiento; comisiones, SaaS, liquidaciones y facturación; pasajeros/soporte; SOS, incidentes y auditoría; inteligencia de demanda/ocupación; configuración central de comisiones, precios, planes, límites y permisos. Personal interno autorizado puede abrir una vista contextual de operadora para soporte, con registro de auditoría. Las cifras del diseño conceptual NO son datos reales. **Snapshot canónico:** `docs/snapshots/2026-11-18-rutasec-admin-centro-operaciones.md`. Estado: decisión/documentación; NO implementación, pruebas ni despliegue. Preservar demo GitHub Pages; verificar Cloudflare antes de desarrollar; mantener prioridad Standard funcional primero.


## Decisión 2026-11-18 — Rediseño UX de consola de operadoras (pendiente de implementar)
El propietario evaluó la interfaz actual de operadoras y determinó que resulta demasiado compleja, con exceso de botones superiores. Se acuerda orientar el diseño a una **aplicación móvil con navegación inferior persistente de cinco pestañas**, pantallas diferenciadas y subpestañas contextuales; reducir la exposición simultánea de controles, sin eliminar ninguna capacidad. Propuesta de agrupación:
1. **Inicio:** resumen, indicadores, actividad reciente y alertas.
2. **Viajes:** publicación, edición, rutas, horarios, salidas y filtros.
3. **Reservas:** pasajeros, reservas, solicitudes privadas, cobros, reembolsos y escaneo/validación QR.
4. **Flota:** vehículos, conductores, mantenimiento, asignaciones y mapa/seguimiento (según plan).
5. **Más:** empresa, personal, finanzas, marca, perfil, usuarios, permisos y configuración.
La navegación debe ser coherente en Standard/Premium y mostrar únicamente funciones habilitadas para el plan, sin confundir módulos Premium demostrativos con capacidades productivas. Usar jerarquía por pantallas y pestañas secundarias, con acciones principales contextuales. Conservar funcionalidades y datos; no rediseñar destruyendo flujos existentes.

**Inventario verificado en GitHub:** `bookings.mjs` genera `operatorSubnav` con 12 secciones: `overview` (Resumen), `livefleet` (En vivo), `resources` (Recursos), `staff` (Personal), `finance` (Finanzas), `company` (Empresa), `rides` (Viajes), `reservations` (Reservas), `payments` (Cobros), `scanner` (Escanear QR), `profile` (Perfil), `brand` (Mi marca). La navegación actual oculta `#bottomNav` en pantalla de operadora; la subnavegación usa cuadrícula de botones. El código incluye creación/edición/cancelación de viajes, reservas, solicitudes privadas, cobros demo, escáner QR, perfiles y personalización; los paneles Premium de flota, personal, finanzas y empresa usan datos ficticios de demostración. No confundir presencia de código con funcionamiento verificado en Cloudflare.

**Estado:** decisión y propuesta UX documentadas, no implementadas ni desplegadas. Preservar demo GitHub Pages intacta; no cambiar Cloudflare ni código hasta autorización expresa y auditoría del entorno funcional.


## Decisión 2026-11-18 — perfiles públicos personalizables y reputación de operadoras
Cada operadora tiene una **página pública propia** dentro de RutasEC, con URL compartible, identidad y catálogo de flota y viajes publicables/reservables. **No es una web ni backend independiente**: es una vista configurable del mismo SaaS multioperadora. Personalización prevista: nombre, descripción/textos, logotipo, portada, fotografías, colores y ciertos ajustes de presentación; mayor profundidad de marca y miniapp en Premium, sin retirar el perfil público esencial de Standard.

**Sistema de reputación estilo Google Maps:** los pasajeros que contrataron y completaron un viaje pueden calificar la operadora con **1 a 5 estrellas**, con **comentario escrito opcional**. Mostrar puntuación agregada, número de valoraciones y reseñas individuales en el perfil de operadora y en resultados del marketplace. Vincular cada valoración a pasajero/reserva/viaje completado; una valoración por pasajero y viaje elegible, con controles antifraude y protección de privacidad. Mostrar distintivo de viaje verificado cuando proceda. Las operadoras pueden responder públicamente; RutasEC administra reportes y moderación sin permitir borrar opiniones negativas legítimas por conveniencia. El plan Premium **no altera puntuaciones ni privilegia la eliminación de reseñas**. Mantener reputación independiente de la personalización comercial.

**Flujo:** viaje completado → invitación a calificar → selección obligatoria de 1–5 estrellas → comentario opcional → publicación/moderación según política → actualización del promedio y visualización pública. Definir reglas de edición, disputas, elegibilidad y publicación al implementar; no inventar reseñas ni estadísticas reales.

**Estado:** decisión funcional y arquitectura conceptual documentadas; no se acredita implementación, prueba ni despliegue. Mantener prioridad Standard primero, con perfil básico y reputación verificable; ampliar personalización Premium después. Snapshot: `docs/snapshots/2026-11-18-perfiles-reputacion-operadoras.md`.

## Circuito de presentación P0–P4 — 2026-11-24

Prioridad del propietario: publicar datos ingresados por él; cero empresas, vehículos, viajes o GPS precargados. Portal /pilot/ reutiliza cuentas, organización, flota/asignaciones/invitaciones, D1, reservas/QR, operaciones y GPS existentes. Menú administración Operación / Vehículos y equipo; conductor Hoy / Mi semana. Perfil/identidad enlaza al editor existente. Administración ve todos sus viajes con vehículo/conductor y mapa de unidades en curso, limitado a su empresa. Conductor no recibe equipo/invitaciones/finanzas ni viajes ajenos.

Por defecto Solo este viaje. Frecuencias optativas diaria/semanal/mensual con fecha final y vista previa explícita sin escrituras; publicar requiere confirmación. Cada instancia tiene inventario independiente. No se activó renovación automática. Migración0030 aditiva, conserva datos y documentación; elegibilidad de formación explícita sin falsificar revisión legal. No se incluyó S1/0025, Android ni pagos reales.

Pruebas dirigidas: siete casos de piloto/recurrencia PASS y Chromium con invitación/registro, vista previa, compra, lectura jsQR desde vídeo local, permisos de conductor, GPS emulado, observador anónimo y fin de enlace PASS. Se corrigieron errores administrativos mostrados al conductor y meta.changes de finalización afectado por trigger. Capturas1280/390 inspeccionadas. Mapa del navegador local usa tiles externos bloqueados; no demuestra cartografía/red/GPS físicos. Regresión y despliegue en verificación; actualizar con Actions/commits antes de cierre. Cámara, contactos, cuatro vehículos y teléfonos físicos siguen pendientes, sin bloquear entrega técnica.

## Entrega publicada del circuito — 2026-11-24T06:37Z

Fuente295bd0b26cbe8f3782ca4a1f2e2a16da8e3df87f. Actions45340992233 verify/deploy SUCCESS:74pruebas y8recorridos navegador. Migración0030 aplicada en D1 existente; health pilot-circuit-v1, D1/R2true, pagosdisabled. Versiones API2ceaf44e-6f94-4e5c-b185-3b874f4b5f47, web29ecaf5c-9a04-4023-a20e-1ab6ef583d96 y admina9fbc7f1-6163-4f63-8d9a-de6110b2c600. Recuperación nativa D1 comprobada mediante metadata, sin exportación/restauración ni borrado.

URL de operación: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ . Marketplace: https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Navegador público390/1280 PASS: acceso piloto redirige a cuenta, registro sin código visible, sin desbordamiento ni erroresJS. Assets pilot/join/GPS/permisos coinciden byte a byte con fuente; dashboard anónimo401. Google y correo reales siguenfalse; teléfono/correo+contraseña del piloto no dependen de esos proveedores. No es login mediante WhatsApp.

Main permanece0e8934886b30ec9eec8db5a26886ba4bafcd6b4a y Pages HTTP200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f intactos. No se sembraron datos/GPS/cuentas en público. Pruebas reales con cuatro vehículos/conductores/cámaras y teléfonos independientes siguen EN PRUEBAS; fixtureGPS/cámara de CI no las valida. Mantener aplicación visible para GPS web. El plan171tareas continúa: no se declaran completadas todas las fases ni seguridad comercial. Evidencias y capturas: docs/evidence/2026-11-24/presentation/.

## S0 publicado y comprobado — 2026-11-24T10:15Z

Fuente45ed4b3d1ffa768de1eca995cb58cd7216560e10, Actions45372210818 verify/deploy SUCCESS.74 pruebas y8recorridos navegador PASS, incluido empresa→formulario del demo→vehículo/capacidad sin conductor/invitación/placa→publicación→compra independiente→QR→escaneo del operador→inicio/GPS→seguimiento público→finalización. Prueba local específica PASS23.66s; no se crearon datos de prueba en público.

/pilot/ confirmado públicamente con schema0031_simple_pilot, revision simple-pilot-v1, D1/R2true, pagosdisabled. Activos app/CSS/template/GPS coinciden byte a byte con el árbol probado. Chromium anónimo390/1280 confirma entrada/registro sin errores ni desbordamiento; dashboard401 sin sesión. Los fallos iniciales de acceso desde runner se debieron al proxy/CA del entorno; se configuró el proxy en el navegador de verificación, sin modificar TLS de la aplicación.

API3f8456a1-ac3a-45f6-84d9-209e9fe2bffb; web682d6e21-63d1-4bc6-ab90-0ff5f3370604; admina910e256-68d9-4787-9976-4ace29837ea3. Migración0031 aplicada sin borrar datos; D1 Time Travel metadata comprobada sin exportar/restaurar. Main0e8934886b30ec9eec8db5a26886ba4bafcd6b4a y PagesHTTP200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f intactos. No se desplegó el trabajo descartado de invitaciones.

S0-UI/API/despliegue VALIDADA en entorno de desarrollo; S0-FISICO PENDIENTE con teléfonos/cámara/GPS reales. Geolocalización/vídeo emulados no acreditan sensores físicos ni conducción. La aplicación transmite ubicaciones del dispositivo y no inventa posiciones; mantener el navegador visible. Cuenta normal existente conserva permisos; no se requiere crear conductores ni nuevos roles. Pagos simulados, sin cobros.

URL: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ . Menú inferior Mis viajes / Crear viaje / Mi empresa. Marketplace: https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Guía: docs/PRESENTATION_PILOT.md. Evidencias: docs/evidence/2026-11-24/simple/. Plan completo sigue vigente, fuera de este circuito no se dan por cerradas las fases.

## R1 publicado — 2026-11-24T12:33Z

Fuentea72479aab0c35ea657bae9d27ea359c9d26fa9e0; Actions45393517383 verify/deploy SUCCESS,75 pruebas y9recorridos navegador. Incluye creación de cuatro vehículos y cuatro fichas laborales desde UI, vínculo persona/unidad/salida persistente y aislado, cuatro sesiones GPS emuladas independientes, próxima salida sin punto falso, selección/mapa global, boleto/QR/embarque, tres métodos de pago ficticios, WhatsApp/nativo con activación de usuario y enlace que sobrevive al polling. Cerrar uno de cuatro viajes deja3 y revoca su seguimiento público.

Interfaz publicada: Standard/Premium con menú inferior adaptado. Standard: Viajes, Crear viaje, Vehículos, Reservas, Empresa. Premium: En vivo, Vehículos, Empleados, Gestión, Empresa. Vista de pasajero y Mi cuenta se reubicaron en Empresa; en pasajero cuenta/notificaciones están dentro de Mis viajes y en consola Standard de gestión, Más→Cuenta. Se eliminó el destino principal Avisos, no el servicio de notificaciones. Se conserva la interfaz actual y se reutilizan los campos de pago ficticios y las funciones del demo, sin sus listas/personas/ubicaciones de muestra.

Migración0032 aditiva: standard_departure_staff liga empleado y salida, guarda nombre al asignar, valida empresa/persona activa y rechaza solapamientos en SQL. Alta de salida, bloqueo horario del vehículo y vínculo se confirma atómicamente en el comando existente; persona no necesita una cuenta y no obtiene permisos por figurar en el viaje. Los campos bancarios ficticios nunca entran en el payload; solo enum de método queda en payment_events. La prueba de reembolso verifica un único evento simulated_refund, separado de metadata.

Health remoto operator-workspace-v1/schema0032_trip_responsible, D1/R2true, paymentsdisabled. WorkerAPIa8e6f008-bbc6-4a50-8a2a-419d5911a0af, web6980630f-2345-4263-ba5e-80d335d57e1c, admin50b1c75e-d0a9-4360-9d56-ccf8f4cc4dc7. Activos index/app/CSS/share/payment/notifications/navigation/GPS coinciden con fuente final. Chromium anónimo390/1280 PASS, dashboard401 sin sesión; ninguna cuenta o viaje ficticio creado en público. Recuperación D1 nativa verificada por metadata, sin exportar/restaurar ni borrar datos. Main0e8934886b30ec9eec8db5a26886ba4bafcd6b4a y PagesHTTP200/hashc8f347d3bc0431c5b77aa75a6588e1ae4c5152a5960acb88b7f97480c0cb8f6f intactos.

R1-UI/DATOS/COMPRA/GPS-software/DEPLOY VALIDADA en desarrollo. R1-FISICO PENDIENTE: cámara/GPS real, cuatro vehículos y teléfonos participantes. No se certifican conducción, producción ni contabilidad fiscal. SRI real permanece bloqueado por certificado/configuración/adaptador externo; sus datos/comprobantes de prueba sí funcionan. Pagos bancarios reales continúan desactivados. S1/0025 pospuesta.

Guía e inventario: docs/OPERATOR_WORKSPACE.md. Evidencias: docs/evidence/2026-11-24/workspace/. URL https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/ ; pasajero https://rutasec-web-dev.drbrownlabs.workers.dev/standard/ . Mantener plan171tareas, sin reiniciar ni marcar todas las fases como terminadas por esta entrega.

## R2 — corrección solicitada por el propietario
Premium también necesita Crear viaje como acción propia del menú inferior. Reutilizar el mismo flujo persistente, sin cambiar automáticamente a Standard al publicar ni ocultar vehículos, empleados o gestión. Verificación y despliegue en curso; no cambia D1 ni pagos.

## Ampliación a todo el transporte terrestre — GROUND (2026-11-24)

Alcance autorizado: misma aplicación/Workers/D1/R2/rama, automóviles/SUV/vans/busetas/minibuses/buses de uno o dos pisos. Tipo de vehículo, autorización pública/privada/comercial y modalidad son independientes. Pagos simulados; Premium Inteligente y Android pospuestos; Pages protegido.

| ID | Fase | Dependencias | Aceptación |
|---|---|---|---|
| GROUND-1 | Auditoría tipos/capacidad/inventario | R3 publicado | Inventario de límites y compatibilidad, sin duplicar entidades |
| GROUND-2 | Registro de vehículos/empresas | GROUND-1 | Tipos ampliados, máximo configurable100, autorización empresarial/vehicular persistente |
| GROUND-3 | Distribución de asientos | GROUND-2 | Numeración, filas/columnas/pasillo, uno/dos pisos, bloqueos; reutilizar por salida |
| GROUND-4 | Rutas/terminales/programación/tramos | GROUND-3 | Paradas y frecuencias reutilizables, inventario atómico con tramos no superpuestos |
| GROUND-5 | Marketplace/compra | GROUND-4 | Filtros y comparación, asientos y precio por tramo, boleto/QR persistentes |
| GROUND-6 | Ventanilla | GROUND-5 | Mismo inventario/validaciones, permisos y canal de venta persistente |
| GROUND-7 | Premium/GPS/QR | GROUND-6 | Capacidades nuevas integradas sin módulos separados ni GPS ficticio |
| GROUND-8 | Validación/despliegue | GROUND-7 | Circuito4/12/20/50/70, regresión, migraciones no destructivas y deploy efectivo |

El plan maestro171tareas continúa íntegro; estas fases amplían entidades existentes. Pruebas físicas no se sustituyen con emulación.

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


## Equipo publicado y comprobado — 2026-12-01

Commit remoto82f698716e1f237e74cd7afe91ecda823e0176e9. Actions45659303511: verify SUCCESS y deploy SUCCESS (2026-11-25),84/84 pruebas y11 recorridos navegador. Comprobación actual: health200,revision organization-team-v1, schema0040_organization_invitations,D1/R2true,pagosdisabled. Asset público pilot/team.mjs idéntico al fuente. URL:https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/. Las migraciones0038–0040 fueron aplicadas por la etapa efectiva de despliegue; no solo compilación. Recorridos automatizados no certifican WhatsApp enviado, cámaras físicas ni GPS de vehículos reales.

Main cambió externamente a c777895bc7a137b4b5d7647e0fe07dd754cb9105 (ci:retire legacy Pages deployment in favor of mockup V2). Pages ahora devuelve una redirección HTML a mockup-v2/dist;SHA2566501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17. No es regresión causada por estos commits: no se escribió main ni Pages. Conservar el cambio externo y no restaurarlo ni sobrescribirlo.

04.01–04.18 cuentan con evidencia automatizada integrada y despliegue; aceptación física04.13/04.15 en teléfonos sigue pendiente. H2 completo no certificado. Siguiente trabajo: bloque1 demo nacional, con correspondencia de IDs en docs/NEXT_PHASE_MAPPING.md.


## UX de transporte — orden directa2026-12-01

Recibidas referencias gráficas en docs/UI_REFERENCES_2026-12-01.md. Ya no están pendientes para operadora desktop/móvil, pasajero móvil y Crear viaje. Prioridad02.02–02.07: navegación por cinco familias, Inicio como resumen operativo real y estructura de app ajustada al viewport; después completar transporte integral, sin reducirlo al piloto. Conservar V1 y V2; turismo/hospedajes/experiencias posteriores. La implementación no debe fingir los números ni GPS de las referencias.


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

## Crear viaje progresivo y recurrencia vinculada — 2026-12-01

Reutilizados formulario y servicios existentes. Tres pasos, hora de llegada, frecuencia optativa y revisión de fechas antes de publicar. Selección de vehículo recupera el conductor habitual; una elección distinta se conserva en plantilla, instancias y renovación sin modificar la ficha del vehículo. Migración0041 aditiva con validaciones SQL y aislamiento. La revisión/cancelación conserva campos y no crea salidas. Corregido bloqueo de navegación que se detectó después de confirmar la publicación. Opciones de ruta/paradas permanecen contextuales y su duración sigue la llegada elegida.

Pruebas locales85/85PASS (467.3s compartiendo CPU con navegador). Cuatro recorridos ChromiumPASS: Ground23.9s, workspace89.1s, Equipo25.9s y presentación40.4s. Incluyen serie semanal de tres fechas, cancelar revisión sin escrituras, conductor alternativo preservado, renovación/idempotencia, licencia vencida/empresa ajena/conflictos rechazados, inventario web/ventanilla, bus70plazas, QR y cuatro emisores GPS emulados. Se encontró y corrigió menú deshabilitado después de publicar; se repitieron los cuatro recorridos completos. Ajuste visual final de espaciado y contraste móvil en revisión; no confundir pruebas con teléfonos o GPS físicos.

Despliegue anterior comprobado a32b5e8a/Actions46712094840 verify+deploySUCCESS; health0040/D1/R2true/pagosdisabled. Este incremento0041 todavía pendiente de CI/publicación. Fases02/07/08 globales siguen abiertas. Continuar transporte; la retirada de vocabulario es secundaria. V1/V2/Pages y datos conservados.


Cierre local:85/85 pruebas funcionalesPASS y4/4 recorridos navegadorPASS. Tras el ajuste visual, workspacePASS72.9s y repeticiónPASS75.5s con captura sin transiciones; colores activos móviles comprobados (texto amarillo sobre fondo oscuro). Un recorrido interrumpido alrededor de la reconexión del entorno agotó15s al segundo empleado; la instrumentación añadió trazas únicamente de comandos de empleados de fixtures y la repetición completa pasó. No se cambió lógica empresarial sin causa comprobada ni se presenta ese fallo como corrección de producto. CI debe repetir el recorrido. Capturas revisadas en docs/evidence/2026-12-01/trip-wizard-390.webp y trip-wizard-1280.webp. Publicación0041 todavía pendiente de Actions; siguiente tarea según dependencias del plan, sin volver a limpieza de etiquetas.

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

Cierre local0042:88/88pruebasPASS419.0s; workspace77.5sPASS y regresiónGround/Equipo2/2PASS. Incluye validación de referencias malformadas, restricción SQL que rechaza fichas sin persona ni conductor, archivo/reactivación, historial y preservación del viaje. No se requiere ampliar/repetir la suite tras este cierre salvo cambios o fallos nuevos. Commit y publicación pendientes de Actions; conservar aceptación física pendiente.

Cierre de propietarios:e08c683f1d9eef8b0ada39bdce28071bdb4c4fbe,Actions46774329861 verify/deploySUCCESS. Health0042_vehicle_owners,revisionworkspace-vehicle-owners-v1,D1/R2true,pagosdisabled. /pilot/owners.mjs remoto coincide con el fuente publicado (comparado con gitHEAD, no con cambios nuevos sin publicar).88pruebas y11recorridos CI. No se insertaron propietarios ficticios en Cloudflare; pruebas contra Miniflare temporal.

##05.03–05.07 — ficha de vehículo, kilometraje y documentos

Auditoría/reutilización: premium_vehicle_profiles, premium_odometer_history, trigger de kilometraje creciente y documentos privados/R2 ya existían; faltaba conectarlos a la ficha principal de Flota. Se reutilizan sin crear tablas ni otra fuente de kilometraje. Campo opcional de kilómetros reales declarados: vacío no inventa0; actualización conserva el próximo mantenimiento e historial, y si el kilometraje disminuye se revierte toda la edición del vehículo. Dashboard y ficha leen el mismo registro que mantenimiento.

Matrícula, cobertura/seguro y revisión se cargan desde su grupo contextual en la misma ficha, con reglas de tipo/tamaño/vencimiento existentes y enlaces privados a lo guardado. Foto existente se carga/decodifica en la lista. Error durante un documento posterior permite reintentar sin duplicar vehículo ni cargas ya completadas; cambiar un archivo genera una nueva clave de carga. Vencimientos nuevos solo aparecen cuando se selecciona reemplazo. La revisión documental sigue siendo distinta de la autorización de cuenta.

Estado operativo reutiliza el backend existente. Disponible/mantenimiento/fuera de servicio/pendiente se gestionan en Datos adicionales; la ficha los muestra y Crear viaje solo ofrece vehículos activos. Se conserva la opción de alta en línea y no se añaden prerequisitos de cuentas de conductores.

UX: frameResourceForm comparte cabecera y acciones persistentes entre fichas de vehículo, conductor y propietario; campos con scroll interior, sin perder Cerrar/Guardar. Capturas390/1280 revisadas en docs/evidence/2026-12-02. No cambia navegación general ni módulos de reservas/pagos/QR/GPS.

Pruebas focalizadas5/5PASS34.4s: recursos, gestión empresarial, kilometraje creciente/calendario Premium y propietarios. Verificación atómica de rollback del modelo si disminuyen km, conservación del umbral de mantenimiento y secuencia12000/12500/14000 en el mismo historial. Navegador identidad+workspace2/2PASS89.0s; frame finalGround17.9s yworkspace75.6sPASS; corrección de camposhidden comprobada17.8sPASS. Recorrido finalGround20.4sPASS: año/km/foto+3documentos,503antes del alta y503posterior en seguro, reintento con un vehículo y cuatro archivos únicos, decodificación de foto, ficha recargada con km/enlaces, cabecera/Guardar visibles390/1280, mantenimiento excluido del selector y reactivación, compra/ventanilla/QR. El caso de filtro esperaba el montaje del selector antes de contar opciones; se conserva la aserción, sin cambiar producto por una lectura prematura del test.

Sin migración nueva: esquema0042. Publicación de este incremento pendiente de Actions. No cerrar pruebas físicas ni fases05/11/13 por capturas o coordenadas emuladas. Próxima diferencia del plan: asignaciones temporales y prioridad de conductor por periodo/viaje, conservando todo el historial. La limpieza de etiquetas sigue siendo secundaria.

## Cierre de publicación de ficha de vehículo
2f3fc6e42ecfa0b905ef38d3fc554eaa6198d3f9 publicado: Actions46778028281 y46778035716 SUCCESS;88 pruebas de backend y11 recorridos de navegador. Se ejecutó deploy de API/web; salud pública0042 con D1/R2true y resources.mjs coincide con el commit. La incidencia del selector exacto queda resuelta sin omitir comprobaciones.

2026-12-02: base de reasignación individual reutiliza service_changes con details_json y añade historial tipado del conductor0043. Mantener snapshot real del nuevo vehículo y claims existentes; no cambiar boleto/QR. Periodos automáticos siguientes, todavía pendientes. Ver docs/DRIVER_REASSIGNMENT.md.

Cierre remoto2026-12-02: d973af6/Actions46950868266 verify+deploy SUCCESS,90pruebas backend y11navegadores; PR46950889857 SUCCESS. Salud0043/D1/R2true/pagosdisabled; módulos públicos exactos y Pages intacto. Continuar06.02/06.04/06.07 por docs/DRIVER_PERIODS_PLAN.md, aún no implementadas.

2026-12-02: periodos0044 locales por docs/DRIVER_PERIODS.md/snapshot03. Prioridad SQL compartida explícito>temporal>habitual; nuevas publicaciones automáticas dejan overrideNULL, los registros históricos explícitos se preservan. Revisión aplica cambios a salidas automáticas futuras en lote, con guard de revisiones/conjunto completo/embarque concurrente. Aún sin deploy al registrar. No duplicar perfiles ni reescribir boletos.

Cierre remoto0044: e561e7bc19d6af883170c47ffa51e71ae8fb7809(funcional740bd3d), Actions46961760192 verify+deploy SUCCESS;92/92backend y11/11recorridos de navegador. D1 migrada0044_driver_periods; salud pública workspace-driver-periods-v1/D1true/R2true/pagosdisabled. Cinco archivos públicos(driver-periods/resources/app/trip-fields/pilot.css) idénticos byte a byte a fuente. Pages200/sha2566501902d…f5c17 sin cambios. No se crearon datos públicos ni infraestructura duplicada. Pruebas físicas y resto de fase06 permanecen pendientes.

2026-12-02:06.05 pendientes distingue conductor de responsable y evita ocultar nuevas publicaciones por filtros previos;06.08 habitual reutilizado y validado sin reescribir salidas existentes. Temporal tiene prioridad al publicar/renovar; la modificación de salidas publicadas exige editor o revisión de periodo. Ver docs/ASSIGNMENT_STATUS.md y docs/HABITUAL_DRIVER.md; publicación de estos dos incrementos pendiente al registrar.

Cierre remoto06.05/06.08: commits cda82c587e7d43b28a38513c513a1c73d84fe930 y7150342c53a00ff866cf5599f3fcfe3e6d166295 publicados; Actions46967753420 verify+deploy SUCCESS,93/93backend y11/11navegadores. Salud0044_driver_periods/revisionworkspace-assignment-status-v1/D1true/R2true/pagosdisabled. App/resources/departure-editor/CSS públicos idénticos a fuente. Pages conserva sha2566501902d…f5c17. Sin nueva migración ni infraestructura. Preservar límites09.03-PAG, servicios privados sin departure y pruebas físicas; no cerrar fase06 global por este incremento.

07.02: tarea activa y siguiente paso en CURRENT_STATE.md; evidencia específica docs/REUSABLE_ROUTES.md. Sin reconstruir rutas, recurrencia ni viajes ya validados.

08.01: contexto específico docs/SCHEDULE_TEMPLATES.md, ficha operativa CURRENT_STATE.md; no repetir auditoría ni reconstruir programación.

08.03: continuación y fuentes específicas en CURRENT_STATE.md y docs/RECURRENCE_INTERVALS.md; no reiniciar ni reauditar cierres anteriores.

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


08.13 VALIDADA(software): fuente4b020d64ad1431c20cb50d25a18ebc2999fa7353 / Actions47229976715 verify144694180187 y deploy144698392294 SUCCESS;124backend+11navegadores. Local124/124PASS761.308s; CI124/124PASS182.550s.0048/workspace-group-templates-v1/D1/R2true/paymentsdisabled/ocho assets exactos/Pages intacto. Evidencia única docs/GROUP_SCHEDULE_TEMPLATES.md.


08.14 EN PRUEBAS: edición individual existente reutilizada; cancelación accesible en menú contextual, confirmación clara, error/reintento y control de revisión. Guardas transaccionales trips.write para cancelación y recurring_stop.2dirigidasPASS34.724s;11navegadoresPASS y workspace final117.603s. Sin migración. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md; backend completo/CI/deploy pendientes.


08.14 VALIDADA(software): fuentede7b5a57f1aa0178dbe79c100dcdc31956cd001f / Actions47234124481 verify144708597374 y deploy144712228085 SUCCESS;126backend+11navegadores. Local126/126PASS748.195s; CI126/126PASS131.964s; workspace final117.603s.0048/workspace-instance-changes-v1/D1/R2true/paymentsdisabled/nueve assets exactos/Pages intacto. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md.


08.15 EN PRUEBAS: edición de futuras salidas publicadas por periodo/horario/unidad, revisión sin escrituras y guardado individual existente con resultados/retry idempotente. Plantilla y finalizadas intactas.2API PASS14.209s;11navegadores localesPASS, workspace final126.473s con respuesta perdida tras commit y reapertura del nuevo horario. Sin esquema/infra nuevos. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md; suite backend completa y CI/deploy pendientes.


08.15 VALIDADA(software): fuente4c902780ca85207dd5f55bbb43c852e937b8b4c6 / Actions47238818385 push verify144724731128 y deploy144727479161 SUCCESS;128backend+11navegadores. Local128/128PASS739.405s; CI128/128PASS132.858s; workspace126.473s.0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md.


08.16 EN PRUEBAS: producto existente reutilizado sin cambios. Nueva prueba de sustitución con asiento vendido PASS9.660s: incompatibles rechazan API/D1 sin pérdidas; compatible conserva IDs/claims/QR/tarifa y evita duplicados/reventa. Full129 y CI pendientes. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md, sección08.16.


08.16 VALIDADA(software): fuente de pruebasb645b10cd5300eafbc8629252153fb1b36e88201 / Actions47261863508 verify144802988327 y deploy144805555115 SUCCESS;129backend+11navegadores. Local129/129PASS661.766s; CI129/129PASS146.850s. Producto/UI/esquema idénticos a15;0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md, sección08.16.


08.17 BLOQUEADA(datos/elección reales): generador4unidades/56salidas ya comprobado y desplegado; falta identificar operadora, cuatro vehículos/conductores y semana elegida. No se afirma ausencia de registros; no se publicaron viajes presembrados. PLAN321 exige recursos reales;09.01dependeFase08validada. Solicitud de datos pendiente por async. Evidencia única docs/REAL_PILOT_WEEK.md; sin código/migración/despliegue nuevo.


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
