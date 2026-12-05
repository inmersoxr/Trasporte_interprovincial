# Operación pendiente y validación integral B5

Estado: EN PRUEBAS. Base901865b. Hito conjunto11.13 y arrastres06.01–06.10 privados/personalizados; después cierre softwareB5 reutilizando una sola regresión/CI de este producto. No se declara validada aceptación física/comercial/SRI.

## Novedades y gastos por viaje11.13
Tabla aditiva0052, vinculada porID al seguimiento, unidad, operadora y actor. Un conductor asignado comunica novedades o gastos; gestión resuelve novedades y finanzas aprueba/rechaza gastos. Antes de aprobar, el gasto no cuenta como coste. Al aprobar se inserta exactamente un premium_expense, usando la misma gestión financiera y la fecha registrada en Ecuador. Reportes originales preservados, revisión con CAS y guardas de permisos en transacción. Si Gestión anula después el coste, el reporte muestra ese estado financiero sin borrar su aprobación histórica.

Diálogo compartido en jornada/operación/GPS/manifiestos y bandeja financiera. Formularios conservados tras503; páginas100 y cursores. No envía alertas de emergencia ni dinero. El registro manual no acredita comprobantes fiscales ni hechos físicos.

## Perfiles de privados y personalizados06
Migración aditiva0053: mismo standard_drivers y ventana temporal/habitual, enlaces por servicio, historial y permisos específicos. Prioridad explícito > temporal > habitual; una elección explícita sin conductor se conserva. Reservas nuevas capturan asignación automática al crear su slot; cambios de unidad/hora/configuración actualizan solo automáticos pendientes. Servicios iniciados/embarcados conservan su conductor. No se inventa retrospectivamente un conductor para registros anteriores sin perfil: mantienen su compatibilidad anterior y se muestran pendientes hasta asignación explícita.

Guardas de conflictos entre privados, compartidos y ausencias; licencia y empresa revalidadas. Edición de periodos incluye los privados en revisión y hash; una reserva nueva entre snapshot y commit revierte el cambio. Perfiles sin cuenta permitidos, sin exigir invitaciones. Permisos de operación/embarque/GPS/novedades dependen del servicio, no de una asignación genérica de unidad cuando existe perfil explícito. Se conserva precio, QR, elección de cotización, asientos y pagos del piloto.

Workspace y jornada incorporan lista de privados/personalizados con inicio/preparación/odómetro, seguimiento, registro, novedades, edición y acceso al escáner existente. API por fecha/recurso/actor con100por página; prueba111servicios verifica100+11 y cursor vinculado al contexto. La lista expandida pausa refresco automático y permite actualización explícita, igual que agenda compartida. La grilla identifica salidas compartidas y la lista de privados utiliza el mismo periodo/selección de día y filtros de recurso, con contadores separados. No se mezclan ocupación por asiento y precios por vehículo.

## Evidencia dirigida
7testsAPI PASS69.029s:6privados (roles/QR/embarque/GPS/cierre, prioridad, cotización libre, conflictos, paginación y carrera de revisión) +1novedades/costes (CAS, aislamiento, conservación y no duplicación). Dependencias compartidas/periodos/embarque7PASS59.328s. Workspace con novedades PASS121.402s; presentación con privado PASS44.264s tras corregir la lectura emulada; comprobación final del mismo flujo y etiquetas PASS38.704s/39.694s total. Capturas actuales docs/evidence/operation-reports y private-operation, móvil390/escritorio1280. Las capturas anteriores de execution-batch se conservan en su versión validada; no se sustituyen por salidas temporales de pruebas.

La ejecución conjunta detectó una muestra de geolocalización emulada anterior al nuevo privado: el producto marcaba correctamente «Sin posición reciente», no hubo errorJS. El fixture entrega una nueva ubicación emulada para el segundo trayecto. Se conserva la aserción «GPS actualizado» y el diagnóstico de estado, sin modificar el protocolo ni fingir posición en producción. Prueba humana de carretera sigue pendiente.

Regresión local completa145/145PASS859.526s, cero fallos/omitidas. CI/deploy pendientes. Revisión prevista transport-operations-v1/schema0053. No nueva infraestructura, servicios de pago ni cambios en main/V2/Pages. Rollback conserva tablas y datos aditivos; al volver a un Worker anterior no dar por disponibles las pantallas nuevas ni la revisión ampliada de privados. No restaurar D1 ni eliminar historial.

## Pendientes que no bloquean software independiente
08.17 y05.12/13.01–03: seleccionar recursos y semana reales, sin sembrar viajes falsos. H8/13.07–09: cámaras/teléfonos/conexiones/GPS/odómetros físicos.12.14: preparación fiscal existente, pero adaptador/firma SRI, certificado, configuración y revisión fiscal pendientes; ninguna factura autorizada. Nómina y liquidaciones son gestión interna, no certificación laboral/IESS ni transferencias. RevisiónSenior/seguridad comercial y segmentación definitiva pendientes. Android/OTA/GPS nativo en segundo plano/PremiumInteligente pospuestos por alcance vigente.


El cierre software quedó desplegado y verificado en Cloudflare con el commit dc7842f y Actions 47450558200. Pasaron 145 pruebas locales y en CI, además de 11 suites de navegador. Health confirma transport-operations-v1, esquema 0053, D1 y R2 operativos. Los 19 archivos contrastados coinciden con el build y el contenido de Pages conserva su hash. Evidencia en docs/evidence/private-operation/deployment.json. La aceptación física, SRI y las revisiones especializadas siguen pendientes.
