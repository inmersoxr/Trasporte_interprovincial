#07.02 — Rutas reutilizables

Estado: EN PRUEBAS. Fuente local sobre69c18ad; no desplegada todavía. Dependencia07.01 comprobada. Alcance: integrar las rutas compartidas existentes en el creador actual sin reconstruir programación, vehículos ni reservas.

## Implementación
«Usar una ruta guardada» abre un selector acotado al viewport, con búsqueda, terminales, vehículo, tarifa, duración y paradas. Recupera los datos en el mismo formulario y conserva fecha/conductor como decisiones de la nueva salida. Una ruta coincidente reutiliza su offer_id; editar recorrido/unidad/tarifa produce una configuración nueva sin alterar las salidas anteriores. El servidor compara todos los campos y las paradas; no acepta identificar una ruta mientras se cambia su precio desde el navegador.

GET /api/pilot/routes?operatorId=…&q=…&cursor=… requiere trips.write dentro de la empresa autenticada. Devuelve40 configuraciones por página, elimina configuraciones idénticas de ofertas históricas sin borrar filas y mantiene búsqueda/paginación. No devuelve reservas ni datos de pasajeros. Solo ofrece rutas compartidas activas con unidad activa y duración compatible con el creador (hasta24h); las modalidades y APIs existentes se conservan.

Archivos: standard-reusable-routes.mjs (reusableRoutes/matchingReusableRoute), standard-route-offers.mjs (prepareRouteOffer), standard-pilot.mjs, standard-pilot-roundtrip.mjs; pilot/route-library.mjs, route-editor.mjs, app.mjs y pilot.css. No añade tablas, migraciones ni infraestructura. Es compatible con0045.

## Evidencia
-7/7 pruebas dirigidasPASS52.025s: dos nuevas de reutilización y cinco regresiones de ida/regreso. Reutilización del mismo ID en publicación individual, recurrente y par; reintento sin duplicados; conflicto concurrente200/409 sin ofertas extra; otra empresa/conductor sin permiso403; precio, unidad, embarque, características o paradas incompatibles rechazados; ruta desactivada no reutilizable.47 ofertas equivalentes a45 configuraciones recorren dos páginas sin truncamiento.
-Workspace inicialPASS86.851s: seleccionar ruta, recuperar terminales/parada, publicar con mismo ID, cambiar tarifa en otra publicación conservando el precio anterior. Inspección390/1280 encontró rutas visualmente ambiguas; se incorporan terminales/duración/paradas y workspace finalPASS111.636s confirma fallo503/reintento sin perder fecha, búsqueda vacía, selección, recuperación y publicación con mismo ID; tarifa nueva conserva la anterior. GroundPASS26.405s. Capturas390/1280 finales inspeccionadas y archivadas en docs/evidence/2026-12-03/reusable-routes-*.webp.
-Suite general100casos y recorridos finales en ejecución; recoger resultados antes de validación/publicación. Evidencias visuales finales pendientes.

## Cierre pendiente
CI11recorridos y despliegue efectivo, health workspace-reusable-routes-v1/schema0045, archivos públicos exactos y Pages intacto. Aceptación física no sustituida por Chromium. Rollback: versión anterior de Workers; no hay migración ni datos que restaurar. Pagos reales siguen deshabilitados.
