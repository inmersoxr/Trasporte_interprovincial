# 07.02 — Rutas reutilizables

Estado: VALIDADA(software). Fuente4c1bc5f; Actions47025470821 verify+deploy SUCCESS,100backend+11navegadores; health0045_return_pairs/workspace-reusable-routes-v1/D1/R2true/pagosdisabled; cuatro assets públicos exactos y Pages intacto. Dependencia07.01 comprobada. Alcance: integrar las rutas compartidas existentes en el creador actual sin reconstruir programación, vehículos ni reservas.

## Implementación
«Usar una ruta guardada» abre un selector acotado al viewport, con búsqueda, terminales, vehículo, tarifa, duración y paradas. Recupera los datos en el mismo formulario y conserva fecha/conductor como decisiones de la nueva salida. Una ruta coincidente reutiliza su offer_id; editar recorrido/unidad/tarifa produce una configuración nueva sin alterar las salidas anteriores. El servidor compara todos los campos y las paradas; no acepta identificar una ruta mientras se cambia su precio desde el navegador.

GET /api/pilot/routes?operatorId=…&q=…&cursor=… requiere trips.write dentro de la empresa autenticada. Devuelve40 configuraciones por página, elimina configuraciones idénticas de ofertas históricas sin borrar filas y mantiene búsqueda/paginación. No devuelve reservas ni datos de pasajeros. Solo ofrece rutas compartidas activas con unidad activa y duración compatible con el creador (hasta24h); las modalidades y APIs existentes se conservan.

Archivos: standard-reusable-routes.mjs (reusableRoutes/matchingReusableRoute), standard-route-offers.mjs (prepareRouteOffer), standard-pilot.mjs, standard-pilot-roundtrip.mjs; pilot/route-library.mjs, route-editor.mjs, app.mjs y pilot.css. No añade tablas, migraciones ni infraestructura. Es compatible con0045.

## Evidencia
- 7/7 pruebas dirigidasPASS52.025s: dos nuevas de reutilización y cinco regresiones de ida/regreso. Reutilización del mismo ID en publicación individual, recurrente y par; reintento sin duplicados; conflicto concurrente200/409 sin ofertas extra; otra empresa/conductor sin permiso403; precio, unidad, embarque, características o paradas incompatibles rechazados; ruta desactivada no reutilizable.47 ofertas equivalentes a45 configuraciones recorren dos páginas sin truncamiento.
- Workspace inicialPASS86.851s: seleccionar ruta, recuperar terminales/parada, publicar con mismo ID, cambiar tarifa en otra publicación conservando el precio anterior. Inspección390/1280 encontró rutas visualmente ambiguas; se incorporan terminales/duración/paradas y workspace finalPASS111.636s confirma fallo503/reintento sin perder fecha, búsqueda vacía, selección, recuperación y publicación con mismo ID; tarifa nueva conserva la anterior. GroundPASS26.405s. Capturas390/1280 finales inspeccionadas y archivadas en docs/evidence/2026-12-03/reusable-routes-*.webp.
- Suite general100/100PASS559.460s; evidencia visual final inspeccionada. CI/deploy comprobados en el cierre siguiente.

## Cierre comprobado
Actions47025470821 completó verify y deploy; logs verifican100/100backend y11/11recorridos. Verificador público compara cuatro archivos byte por byte y confirma health/Pages. Verifyjob143977175126; deployjob143979880306; restauración no ejecutada. Aceptación física no sustituida por Chromium. Rollback: versión anterior de Workers; no hay migración ni datos que restaurar. Pagos reales siguen deshabilitados.

Integridad de metodología: IDs numerados de PLAN conservados; AGENTS, package.json y workflow idénticos a69c18ad. El recorrido workspace original se conserva completo, añadiendo solo el bloque07.02.
