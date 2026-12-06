# CONECTA — Etapa siguiente: perfeccionamiento de Premium y Super Premium

Directriz del propietario · 6 de diciembre de 2026. Esta especificación sustituye la planificación anterior que mezclaba inteligencia empresarial y UX/UI. El cierre funcional y los siete territorios ya están validados en desarrollo (c7890d2, esquema 0069, 153 pruebas backend y 11 suites de navegador). La siguiente etapa se centra exclusivamente en Premium y Super Premium. No iniciar la fase de interfaz ni el piloto físico como parte de esta etapa.

## Alcance comercial aclarado

Super Premium es la capacidad de conectar un agente de inteligencia artificial a la empresa. El titular elige el agente, define su acceso y puede revocarlo. El contexto operativo y los informes programados son prestaciones de Premium. El agente puede usar ese contexto con permisos propios y proponer acciones sujetas a autorización. [Implementación](PREMIUM_INTELLIGENCE.md).

## 1. Punto de partida y regla de reutilización

No reconstruir los modelos del mundo, Entity Core, Entidadizador, Scorpio, PostGIS, Núcleo, D1, los módulos empresariales ni las integraciones ya implementadas. No iniciar otra auditoría general ni repetir campañas de pruebas ya validadas. Usar CURRENT_STATE.md, CONECTA_AUDITORIA_INTEGRAL.md, COMPANY_EXECUTION.md, PROPUESTA_INTEGRACION_ENTITY.md y el código existente como evidencia. Contrastar únicamente las dependencias y brechas directamente relacionadas con cada incremento. No declarar ausente una prestación sin revisar su implementación.

La migración 0061 y las ampliaciones posteriores ya representan entidades con identidad estable, tipos, atributos, estados, relaciones con vigencia y sincronización por buzón. La base empresarial ya gestiona personal, flota, turnos, ausencias, mantenimiento, programación, finanzas y operaciones. D1 y las API de CONECTA conservan autoridad sobre las transacciones. La integración temporal con Entity, Scorpio, PostGIS y Núcleo ya fue validada. Reutilizarla; el origen HTTPS y credenciales permanentes son una dependencia pendiente de configuración, no motivo para rehacer la integración.

## 2. Premium: perfeccionamiento funcional

Completar exclusivamente las diferencias verificadas entre las prestaciones comprometidas y la operación real de Premium. Reutilizar los registros, permisos, calendario, flota, empleados, ventas, gastos, liquidaciones, reportes y herramientas empresariales existentes. Asegurar que el propietario pueda registrarse como operador, configurar su empresa y utilizar las prestaciones de su plan con datos persistentes. Conservar Standard, su operación y el catálogo comercial existente. No inventar prestaciones, niveles ni precios: contrastar Premium Inteligente y Super Premium con las definiciones comerciales existentes.

## 3. Profundidad del modelo del mundo empresarial

La prioridad es que la inteligencia futura comprenda la empresa y pueda actuar sobre hechos verificables. No crear un segundo modelo paralelo ni copiar indiscriminadamente la base D1 al grafo. Revisar las proyecciones vigentes (0061–0069) y consultas existentes únicamente respecto de los datos requeridos para las capacidades nuevas. Enriquecer solo las brechas reales mediante atributos, estados, relaciones, eventos, observaciones o capacidades de lectura autorizadas, según corresponda.

- Empresa: estructura, funciones, políticas y objetivos registrados, si existen.
- Flota: disponibilidad, asignaciones, mantenimiento, compromisos y costes operativos.
- Personal: roles, turnos, ausencias, responsabilidades y conflictos de agenda.
- Rutas y salidas: horarios, capacidad, ocupación, incidencias, demanda y rendimiento.
- Ventas y finanzas: reservas, ingresos, gastos, liquidaciones y resultados, reutilizando cálculos ya reconciliados.
- Relaciones interempresariales y territoriales: conservar el contexto existente y sus límites de acceso.

No proyectar datos identificativos, secretos, importes privados ni coordenadas individuales a espacios compartidos. Consultar información sensible mediante capacidades autorizadas de la empresa; distinguir hechos, estimaciones y recomendaciones, procedencia, vigencia y datos ausentes. Mantener separación de empresas y permisos también en consultas indirectas del grafo. Extender modelos turísticos por categoría solo cuando se necesite una capacidad empresarial concreta; no rehacer hotel, restaurante, agencia, comercio o GAD como parte de esta entrega.

## 4. Super Premium e inteligencia empresarial

Ampliar incrementalmente el mecanismo de capacidades de Núcleo existente (conecta.inventory.read ya implementada). Añadir solamente las consultas y operaciones empresariales necesarias y aún ausentes, con autenticación, delegación por empresa/actor, permisos, esquemas, idempotencia y auditoría. Reusar comandos transaccionales. No crear otro motor de inteligencia ni escrituras directas del modelo sobre inventario o dinero.

El sistema debe poder observar, analizar, recomendar y ejecutar acciones permitidas con contexto de la empresa: detectar conflictos de asignación, disponibilidad, mantenimiento, demanda, ocupación y oportunidades. Incorporar automatización recurrente bajo reglas configurables, con confirmación explícita para operaciones críticas de dinero, seguridad, asignación o cancelación, opción de desactivar automatizaciones y registro de resultados.

- Resumen diario automático configurable (zona America/Guayaquil, 06:00 como referencia): salidas, boletos, ocupación, ingresos previstos, personal, vehículos, mantenimiento, incidencias y pendientes.
- Alertas durante el día y cierre operativo nocturno, derivados de datos reales; no inventar cifras.
- Entrega en la aplicación con programación real, deduplicación, reintentos, preferencias y trazabilidad. Correo o WhatsApp solo cuando se autoricen y configuren los canales.
- Habilitar la conexión remota existente con Entity Core si se dispone del origen HTTPS y credenciales necesarias. Registrar esa dependencia si falta; no bloquear los incrementos independientes ni presentar pruebas locales como servicio remoto funcionando.

## 5. Aceptación de esta etapa

Validar desde una cuenta de operador de prueba las nuevas prestaciones de Premium y Super Premium, sus diferencias de acceso, las respuestas de Núcleo respaldadas por datos, la entrega real de informes y alertas y las acciones autorizadas. Usar datos aislados, pruebas dirigidas de los cambios y comprobaciones de regresión proporcionales al riesgo; conservar evidencia previa y ejecutar los controles CI exigidos por el repositorio sin añadir auditorías ni ciclos redundantes. Registrar cada brecha corregida, evidencia y dependencia pendiente. No activar pagos reales, no modificar despliegues históricos, no rediseñar las interfaces. Solo incorporar los controles visuales mínimos necesarios para acceder a funcionalidades nuevas, usando la interfaz y componentes existentes.

## 6. Etapas posteriores — no ejecutar ahora

La revisión de UX/UI constituye una fase independiente posterior al perfeccionamiento de Premium y Super Premium: [observaciones de interfaz](NEXT_STAGE_INTERFAZ.md). El mockup V2/B2 es una base aceptable, no una orden de reconstrucción visual. El piloto físico y comercial con una operadora real de Cuenca es un hito posterior; [plan del piloto](PILOTO_EMPRESARIAL_CUENCA.md). La captación puede avanzar por separado, sin cambiar el alcance técnico de esta etapa.

No confundir la publicación de esta directriz con implementación ni aceptación de las funcionalidades pendientes.
