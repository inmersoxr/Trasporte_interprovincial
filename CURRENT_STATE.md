# Estado operativo · RutasEC

Rama codex/cloudflare-standard-junior. Checkout /workspace/rutasec-active. La instrucción vigente del propietario pausa Conecta y prioriza la auditoría funcional y de seguridad del transporte. Se conserva el bloque Conecta publicado en la base 854a490 y el trabajo posterior quedó en el stash local «Conecta Ecuador: pausa solicitada, roles y habitaciones en progreso». V1/V2, main y Pages quedan fuera del alcance.

## Auditoría de transporte · VALIDADA en software

Alcance B1–B5, GROUND, identidad, roles, reservas y pagos simulados, inventario, ejecución, GPS, empresa, administración y recuperación. Matriz funcional, hallazgos, referencias técnicas y pendientes en [Auditoría de transporte](docs/TRANSPORT_SECURITY_AUDIT.md). Base funcional dc7842f y documentación 2018671. El cierre previo de transporte publicó 145 pruebas backend y 11 suites de navegador bajo Actions 47450558200. La base con Conecta estaba desplegada según health con D1/R2, esquema 0055 y pagos deshabilitados.

## Endurecimiento implementado

- Manifiestos e historial autorizados por capacidades efectivas y asignación. Estado operativo con el mismo alcance que GPS. Pruebas de roles mixtos, boletos ajenos, sesiones sin acceso y QR hasta 100 posiciones.
- Autorización de cancelación y cambios en la transacción. En 0058, guardas de pago simulado uno por reserva, importes y eventos inmutables y recibo central preservado al anular. Conserva los números 0056 y 0057 del trabajo Conecta.
- Cabeceras de seguridad para las vistas principales de Cloudflare y JSON de la API. GitHub Pages histórico fuera del build.

## Verificación y dependencias

Fuente d25fc4d. Local, 12 dirigidas aprobadas y cero alertas de npm. CI 47496672989, 146 casos de backend y 11 suites de navegador aprobados. La migración se aplicó en el primer intento de despliegue y el Worker se publicó en el reintento tras un 504 de Cloudflare. Health transport-security-v1, esquema 0058, D1/R2 operativos y pagos deshabilitados. Seis rutas con cabeceras nuevas, seis recursos iguales al build y hash de Pages preservado. Evidencia en [deployment.json](docs/evidence/transport-security/deployment.json). La comprobación remota usó respuestas públicas de solo lectura.

Configuración real de correo y Google ausente en la consulta pública. MFA, verificación de teléfono, conciliación real, SRI, revisión Senior y piloto físico siguen pendientes. Ver los criterios concretos en la auditoría y [FINAL_ACCEPTANCE](docs/FINAL_ACCEPTANCE.md). La siguiente aceptación de seguridad depende de configurar identidad y MFA, revisar los registros históricos y validar el circuito con operadoras y equipos reales. Conecta permanece pospuesto.
