# B5 — Matriz de aceptación y pendientes

Estado software del cierre: EN PRUEBAS. Conserva PLAN171IDs/GROUND, AGENTS y registros anteriores. La instrucción del propietario exige recorrer todos los bloques y continuar trabajo independiente de pruebas humanas. Esta matriz no certifica operación comercial ni fases integrales con aceptación externa pendiente.

|Bloque|Resultado software verificable|Evidencia|Aceptación restante|
|---|---|---|---|
|B1 calendario09.01–12|Publicada y validada; rangos, filtros, páginas y agenda. La grilla distingue compartidos; privados usan el mismo periodo/foco y filtros con lista propia|CALENDAR_EXECUTION + OPERATION_COMPLETION|Recorridos humanos reales separados|
|B2 reservas/embarque10,13.04–07/12|Circuito existente reutilizado: venta web/oficina, tramos/asientos, carreras, QR, roles, precio y reservas conservados; se retienen todas las suites|EXISTING_FUNCTIONAL_COVERAGE + pruebas existentes/CI|Cámara/teléfonos/conexiones físicas|
|B3 ejecución11,13.08–09|Preparación/odómetro publicada; cierre de brecha11.13 en verificación: novedades, gastos y aprobación única vinculada al servicio|SERVICE_EXECUTION + OPERATION_COMPLETION|GPS/odómetros/conducción físicos/H8|
|B4 empresa12,13.10|Ausencias/vacaciones, capas, distribución interna de liquidaciones y cálculo exacto publicados; módulos existentes de flota/personal/AR/AP/nómina interna reutilizados|COMPANY_EXECUTION; CI47441613095|12.14SRI y validación fiscal/laboral/Senior|
|Arrastres06 privados|Implementados y en verificación: perfiles, prioridad, conflictos, cambios por periodo, historial, jornada, QR/GPS y conservación de compra|OPERATION_COMPLETION; private-service-drivers.test|Elección/validación de personas y unidades reales|
|B5 13.11–17 software|Regresión145 y verificación final del mismo hito en curso; no otra ejecución por ID ni reconstrucción de lo validado|Resultados locales/CI y deployment del hito al terminar|Aceptación integral física/comercial pendiente|

## Pendientes concretos, sin sustituirlos por datos inventados

- **08.17,05.12,13.01–03:** identificar la operadora/unidades/conductores reales y la semana elegida, y ejecutar el programa con recursos propios. Motor y plantilla4unidades/56salidas existen; no publicar esa plantilla automáticamente ni llamarla semana real.
- **13.07,13.08/H8 y aceptación física transversal:** escanear con teléfonos/cámaras reales; conducir y comparar GPS/odómetros con dispositivos y conexiones independientes; pérdida de señal/permisos con equipos reales. Las posiciones de QA son emuladas y no acreditan carretera. Se conservaron sus controles de antigüedad y los fallos no se ocultaron.
- **12.14/SRI:** el módulo prepara documentos y declara no autorización. Faltan adaptador/firma/integración SRI, certificado y configuración fiscal del emisor y revisión especializada. No se afirma que sea solo falta de credenciales ni se fabrica respuesta del SRI. No emitir factura fiscal ni transferir dinero para cerrar una casilla.
- **Laboral/comercial:** revisar reglas contractuales/legales, IESS e impuestos con responsables humanos. Nómina y asignación de liquidaciones actuales son registros internos. Revisión Senior y segmentación comercial definitiva continúan pendientes; no declarar producción comercial.
- **Alcance pospuesto:** Android/OTA/GPS nativo de fondo/PremiumInteligente no se reintroducen como requisitos de estos bloques.

## Reutilización y límites

Los76IDs del mapa desde08.17 no certifican los95anteriores automáticamente. Se cerró el arrastre concreto documentado de perfiles privados06, conservando historia y sin reauditar todo el repositorio. Registros históricos sin conductor mantienen su estado desconocido; los nuevos y los editados se vinculan al perfil real existente. No se sembraron datos remotos. Mismo Workers/D1/R2 de desarrollo, main/V1/V2/Pages preservados, sin servicios nuevos ni cobros reales. El cierre exige CI11suites, migración/health y assets comprobados; se añadirá la referencia al observarlos.


El cierre software quedó desplegado y verificado en Cloudflare con el commit dc7842f y Actions 47450558200. Pasaron 145 pruebas locales y en CI, además de 11 suites de navegador. Health confirma transport-operations-v1, esquema 0053, D1 y R2 operativos. Los 19 archivos contrastados coinciden con el build y el contenido de Pages conserva su hash. Evidencia en docs/evidence/private-operation/deployment.json. La aceptación física, SRI y las revisiones especializadas siguen pendientes.
