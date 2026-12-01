#02.02–02.06 — Operadora por familias y resumen real

Fecha2026-12-01. Referencias recibidas en docs/UI_REFERENCES_2026-12-01.md. Se reutilizan pilot/app.mjs, resources, team, Leaflet, membresías/capacidades y backend; no se crea aplicación ni infraestructura.

Implementado: cinco familias con permisos; Inicio con métricas diarias D1, tres próximas salidas y mapa de posiciones confirmadas. Lista completa y creación en Operación; fichas/accesos en Equipo; vehículos/mantenimiento en Flota; empresa/cuenta/clientes/finanzas en Gestión. Altura de aplicación y scroll interno, barra inferior móvil/lateral escritorio. Publicación persistente conserva contexto. Mapa de Inicio no se recrea con cada sondeo. Datos de referencia no copiados.

Pruebas: equipo20.9sPASS; Ground13.9sPASS; compra/QR/cámara emulada/GPS27.5sPASS; cuatro unidades/conductores/fichas/trips y GPS70.7sPASS; viewport360/390/1280 sin desbordamiento global, barra visible tras desplazar listas, logo sin solapamiento; roles/API y métricas de venta/reservaPASS. Capturas locales dashboard-reference-360/390/1280.png inspeccionadas. Mapa base en capturas automatizadas sin tiles porque el transporte de prueba aborta servicios externos; no se generaron coordenadas ni se escribió en D1 público.

Sin migración DB; solo consultas autorizadas agregadas a dashboard. Pagos simulados. Pendiente CI/despliegue efectivo de esta entrega; no dar por desplegada por compilar. No completa todo02: faltan superficies pasajero, herramientas empresariales y formulario de programación según referencias. V1/V2/Pages conservados.
