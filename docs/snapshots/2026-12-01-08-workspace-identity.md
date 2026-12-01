# Identidad empresarial compartida

##03 — identidad en la operadora y jornada del conductor

Se reutiliza company-identity, configuración publicada y medios R2. theme-colors centraliza las funciones ya existentes; theme.mjs conserva sus exports compatibles. La operadora y el conductor aplican dinámicamente colores/logotipo/nombre publicados. Cambiar de empresa limpia primero la identidad anterior, descarta respuestas tardías y conserva datos conocidos ante desconexión; refresco de configuración como máximo cada60s y al volver a abrir. No aplica borradores ni concede permisos por un color o logotipo. Standard recibe identidad RutasEC conforme al backend; roles del conductor siguen limitados a sus asignaciones. Semántica de errores/alertas preservada. El foreground de grises intermedios corrige el hueco de contraste existente, usando negro cuando #111/blanco no alcanzan4.5:1. Nuevas dependencias incluidas en cachés PWA.

Validación local inicial:Company identityAPI+contraste/respuestas tardías3/3PASS7.5s; editor/recorte/R2/perfil público+dos Premium de identidad oscura/clara+Standard+conductorPASS12.4s. El caso de prueba se adapta a la creación Premium automática del piloto (sin insertar de nuevo la suscripción) y a los IDs de auth_identities; vehículo legado identificado explícitamente en fixture de operación antes de usar asignaciones. No se cambia el producto para eludir esas validaciones. Capturas reales390/1280 en docs/evidence/2026-12-01/identity-workspace*.webp e identity-driver-390.webp. Son fixtures locales y no acreditan participantes/GPS físicos.

Regresión integrada de workspace y Ground en curso antes de commit/despliegue de esta tarea. No hay cambios DB ni cobros reales.03 global sigue EN PRUEBAS por validación transversal y dispositivos físicos; no se cierra el plan171tareas.

Regresión final:Ground16.1sPASS,identidadextendida12.0sPASS,workspace71.9sPASS (3/3,102.5s). Se conservan creación de empleados, cuatro unidades/salidas, conductor limitado, publicación recurrente vinculada, compra/ventanilla/QR y cuatro GPS emulados. Próxima comprobaciónCI/deploy; no DB adicional.

Identidad publicada:d0d0ff136438ffc43be05d91e1557b85f174959e / Actions46772022169 verify/deploySUCCESS. /company/workspace-identity.mjs público coincide exactamente con fuente (cmpPASS). Pruebas87 y11recorridos en CI; sin cambio de esquema (0041). Se mantiene pendiente aceptación física y revisión transversal de toda la aplicación.
