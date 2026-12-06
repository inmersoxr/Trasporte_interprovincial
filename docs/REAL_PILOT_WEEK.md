# 08.17 — Programación semanal real del piloto

Estado: **BLOQUEADA — elección e identificación de recursos reales**. Dependencia08.16 validada. No es un bloqueo de compilación, despliegue o secretos de Cloudflare.

## Criterio y evidencia técnica existente

PLAN.md:181/201 exige cuatro vehículos reales, ocho viajes diarios y56salidas independientes en siete días. PLAN.md:313–321 conserva horarios Cuenca–Guayaquil/retorno escalonados08:00–20:00, pero dice expresamente que Unidad01–04 y A–D son referencias, no registros reales. PLAN.md:209 condiciona09.01 a Fase08validada.

El generador ya existe y está desplegado: programación multivehículo, horario por unidad, ida/regreso, resolución de conductores por fecha, revisión sin escrituras, publicación atómica, inventario y boletos independientes e idempotencia. No se reconstruye ni se repiten auditorías de08.04–08.16.

Evidencia comprobada reutilizada: suite completa local129/129PASS661.766s, Actions47261863508 verify144802988327/deploy144805555115 SUCCESS,129casos+11navegadores. El caso `Recurring return groups atomically publish four vehicles and fifty-six ordinary departures with independent paired inventory and safe retries` pasó también en esta suite. Workspace con creación de cuatro recursos y56salidas, múltiples sesiones y horarios ya verificado. Estos datos aislados de pruebas no certifican la semana real.

Fuentes: `cloudflare-dev/standard-program-groups.mjs`, `standard-schedule-operations.mjs`, `standard-schedule-return-plan.mjs`, `standard-schedule-drivers.mjs`, `pilot/program-units.mjs`, `pilot/return-trip.mjs`. Evidencias existentes: RECURRING_RETURNS.md, SCHEDULE_GENERATION_INTEGRITY.md y FUTURE_SCHEDULE_CHANGES.md.

## Lo que falta identificar

- Nombre/enlace de la operadora real autorizada.
- Cuáles son sus cuatro vehículos y conductores reales registrados en la aplicación.
- Fecha inicial de la semana y horarios que el administrador decide publicar.

No se afirma que no existan esos registros: no se han identificado ni verificado para esta tarea. La solicitud por request_user_input_async (nombre de operadora y confirmación de registros) permanece sin respuesta. No solicitar contraseñas, tokens, documentos personales o UUID como acceso; usar la cuenta normal de la empresa y los formularios existentes. No asumir una cuenta ni elegir recursos de otra empresa.

## Reanudación

Con la operadora y recursos identificados, comprobarlos en una sesión autorizada, elegir siete días y las unidades/conductores existentes, revisar56salidas sin escrituras, publicar explícitamente y comprobar persistencia e inventario individual. Registrar evidencia humana/documentada de los recursos reales antes de marcar08.17 y Fase08validadas. La publicación debe corresponder a la elección del administrador, no generar viajes presembrados.

Sin datos/elección reales no se publicaron viajes, no se sustituyeron registros ni se alteró la plataforma.09.01 y posteriores conservan sus dependencias originales, sin marcar fases incompletas como terminadas. Todas las171tareas y ampliaciónGROUND permanecen intactas.

Aplicación: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/
Última revisión pública verificada: workspace-future-changes-v1, esquema0048, D1/R2true, pagos reales deshabilitados, diez assets exactos y Pages intacto. Esta tarea solo documenta evidencia y bloqueo; no requiere nueva migración ni despliegue.


## Instrucción posterior del propietario — 2026-12-04

La validación humana de esta tarea sigue pendiente y no se sustituye por fixtures. El propietario autorizó explícitamente continuar desarrollo, pruebas y despliegue del software independiente: esta aceptación real ya no bloquea calendario ni las fases restantes. AGENTS.md y docs/EXECUTION_BATCHES.md establecen ejecución agrupada, dependencias técnicas y evidencia reutilizable. Los párrafos históricos que bloqueaban09porH5quedan sustituidos por esta instrucción; se conservan como historial.
