# CONECTA — Siguiente etapa: Premium inteligente y piloto empresarial en Cuenca

Fecha de registro: 6 de diciembre de 2026. Estado: PLANIFICADA / NO INICIAR AHORA.
Esta etapa se activa después de terminar el cierre funcional y la expansión territorial actualmente encargados (Cuenca, Guayaquil, Quito, Puyo y Macas, conservando Baños y Manta). No sustituye ni interrumpe las tareas vigentes. No marcar como implementada por este registro.

## Objetivo
Validar comercial y operativamente CONECTA con una operadora real en Cuenca, incluyendo venta de tickets y los planes Standard, Premium y Super Premium. Antes de incorporar la empresa, el propietario debe poder registrarse como operador, configurar una empresa de prueba y recorrer de extremo a extremo los tres planes. La captación del piloto puede comenzar antes, sin desviar el desarrollo actual. No se presupone una operadora contratada.

## Productos y experiencia empresarial
- Standard: registro, empresa, personal, flota, rutas, horarios, tarifas, venta digital y taquilla, reservas, QR, manifiestos, GPS y marketplace.
- Premium: gestión empresarial integral, centro de operaciones, marca y página propias, administración, finanzas, ingresos, gastos, liquidaciones, reportes y estadísticas.
- Super Premium / inteligencia empresarial: Núcleo integrado en la experiencia de empresa, con contexto de Entity Core y capacidades de Núcleo, asistencia conversacional, análisis, planificación, alertas, automatización y ejecución autorizada. La distribución definitiva de prestaciones entre Premium inteligente y Super Premium deberá contrastarse con los contratos y planes existentes; no retirar prestaciones ya comprometidas.

## Núcleo y arquitectura de inteligencia
Núcleo no será únicamente un chatbot: debe comprender la estructura, relaciones y estado de la empresa, usando datos operativos autorizados. Reutilizar Entity Core, entityizador, Scorpio, PostGIS, Núcleo y las APIs existentes cuando corresponda. Antes de implementar, comprobar los contratos y repositorios reales de Núcleo y Entity; no inventar endpoints, duplicar motores ni asumir capacidades no verificadas. Establecer Core remoto permanente por HTTPS, credenciales de servicio, sincronización fiable e idempotente y aislamiento por empresa. D1 y las APIs de CONECTA conservan la autoridad transaccional; las proyecciones de Entity aportan contexto. No permitir escrituras directas del modelo en inventario o dinero.

Núcleo debe consultar pasajeros, salidas, ventas, ocupación, disponibilidad, asignaciones, mantenimiento, rutas, ingresos y gastos; detectar conflictos, anomalías, oportunidades y proponer actuaciones explicables con datos vigentes. Distinguir hechos, estimaciones y recomendaciones; indicar datos ausentes y fecha de actualización.

## Inteligencia proactiva
- Resumen diario automático, configurable por empresa y zona America/Guayaquil (06:00 como referencia): viajes, boletos, ocupación, ingresos previstos, conductores, vehículos, mantenimiento, incidencias, tareas y oportunidades.
- Alertas durante el día ante eventos reales y cierre operativo nocturno con resultados y pendientes.
- Notificaciones en aplicación; correo y WhatsApp cuando estén configurados, autorizados y disponibles.
- Entrega programada real, deduplicación, reintentos, registro de entrega, preferencias y pruebas de aislamiento. No presentar mensajes ficticios como resultados reales.

## Autonomía progresiva
1. Observación del estado empresarial.
2. Análisis de problemas y oportunidades.
3. Recomendaciones concretas.
4. Ejecución asistida mediante capacidades autorizadas de las APIs.
5. Automatización de procesos recurrentes bajo reglas configurables por la empresa.
Mantener permisos por rol, mínimos privilegios, auditoría de acciones, confirmación para decisiones críticas de dinero, seguridad, asignación o cancelación, posibilidad de desactivar automatizaciones y mecanismos de corrección. Probar acceso cruzado denegado, repetición de acciones, concurrencia, fallos y recuperación.

## Piloto y aceptación
1. Cerrar etapa vigente y verificar infraestructura remota e integración Núcleo/Entity.
2. Validar alta de operador propia, planes, permisos y experiencia de cada modalidad con datos aislados.
3. Probar circuito empresa → personal/flota → ruta/salida → venta taquilla/digital desde cuentas independientes → boleto QR → embarque → GPS → finalización → liquidación y reportes.
4. Validar Núcleo con información persistida, consultas, informes diarios entregados, alertas y acciones autorizadas; medir precisión y trazabilidad.
5. Incorporar operadora real de Cuenca con autorización, vehículos, conductores, vendedores, rutas y horarios reales. Realizar piloto físico, incluyendo pérdida de señal, incidencias, recuperación y seguridad.
6. Medir ventas, estabilidad, utilidad de Núcleo, reducción de trabajo administrativo, adopción y disposición a pagar. Obtener aceptación de la operadora.
7. Registrar pruebas, evidencias, dependencias, estado y resultados en documentación del proyecto.

Mantener pagos simulados hasta aprobación comercial y técnica de pasarela, conciliación y requisitos fiscales. No presentar aceptación física, comercial ni integraciones externas como completadas sin evidencia. Conservar Standard/Premium actuales, V2 histórico, datos, permisos, despliegues y regresiones. No comenzar esta etapa por la sola publicación del documento.
