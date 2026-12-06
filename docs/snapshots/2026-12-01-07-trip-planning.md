# Crear viaje y programación vinculada

## Crear viaje progresivo y recurrencia vinculada — 2026-12-01

Reutilizados formulario y servicios existentes. Tres pasos, hora de llegada, frecuencia optativa y revisión de fechas antes de publicar. Selección de vehículo recupera el conductor habitual; una elección distinta se conserva en plantilla, instancias y renovación sin modificar la ficha del vehículo. Migración0041 aditiva con validaciones SQL y aislamiento. La revisión/cancelación conserva campos y no crea salidas. Corregido bloqueo de navegación que se detectó después de confirmar la publicación. Opciones de ruta/paradas permanecen contextuales y su duración sigue la llegada elegida.

Pruebas locales85/85PASS (467.3s compartiendo CPU con navegador). Cuatro recorridos ChromiumPASS: Ground23.9s, workspace89.1s, Equipo25.9s y presentación40.4s. Incluyen serie semanal de tres fechas, cancelar revisión sin escrituras, conductor alternativo preservado, renovación/idempotencia, licencia vencida/empresa ajena/conflictos rechazados, inventario web/ventanilla, bus70plazas, QR y cuatro emisores GPS emulados. Se encontró y corrigió menú deshabilitado después de publicar; se repitieron los cuatro recorridos completos. Ajuste visual final de espaciado y contraste móvil en revisión; no confundir pruebas con teléfonos o GPS físicos.

Despliegue anterior comprobado a32b5e8a/Actions46712094840 verify+deploySUCCESS; health0040/D1/R2true/pagosdisabled. Este incremento0041 todavía pendiente de CI/publicación. Fases02/07/08 globales siguen abiertas. Continuar transporte; la retirada de vocabulario es secundaria. V1/V2/Pages y datos conservados.

Archivos: pilot/trip-wizard.mjs, pilot/app.mjs, pilot/route-editor.mjs, pilot/pilot.css, standard-pilot.mjs, standard-recurring.mjs y migración0041_recurring_drivers.sql. Fuente/commit se registra al publicar; no hay despliegue certificado en este snapshot inicial.


Cierre local:85/85 pruebas funcionalesPASS y4/4 recorridos navegadorPASS. Tras el ajuste visual, workspacePASS72.9s y repeticiónPASS75.5s con captura sin transiciones; colores activos móviles comprobados (texto amarillo sobre fondo oscuro). Un recorrido interrumpido alrededor de la reconexión del entorno agotó15s al segundo empleado; la instrumentación añadió trazas únicamente de comandos de empleados de fixtures y la repetición completa pasó. No se cambió lógica empresarial sin causa comprobada ni se presenta ese fallo como corrección de producto. CI debe repetir el recorrido. Capturas revisadas en docs/evidence/2026-12-01/trip-wizard-390.webp y trip-wizard-1280.webp. Publicación0041 todavía pendiente de Actions; siguiente tarea según dependencias del plan, sin volver a limpieza de etiquetas.


Publicación confirmada de Crear viaje:2be3b82add7781d72294d00e33867684f6bb4c03,Actions46770480324 verify/deploySUCCESS. Health público0041_recurring_drivers,revisionworkspace-trip-planning-v1,D1/R2true,pagosdisabled. /pilot/trip-wizard.mjs público idéntico al fuente (cmpPASS). La consulta urllib sin agente recibió403; curl y la verificación de despliegue confirman funcionamiento, sin modificar protecciones Cloudflare. Fuente localab00f39 reconciliada por equivalencia de árbol con commit canónico2be3b82.
