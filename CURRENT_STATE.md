# Estado operativo — RutasEC

Base sincronizada:69c18ad (2026-12-03). Nuevos AGENTS.md/CURRENT_STATE.md aplicados; cambios07.02 conservados sin conflictos. No releer archivos históricos por rutina.

## Tarea activa07.02 — Rutas reutilizables
EN PRUEBAS. Dependencia07.01 validada. Criterio: recuperar una ruta existente desde el creador con permisos, persistencia, UX comprensible y evidencia; conservar viajes/reservas.
Diferencia ya identificada: route_offers y editor existen; el creador actual no permite seleccionar una ruta anterior. No repetir auditoría.
Cambios en curso: standard-reusable-routes.mjs (búsqueda propia/dedupe/paginación y comparación estricta), standard-route-offers.mjs (reutilizar ID si coincide), standard-pilot.mjs / standard-pilot-roundtrip.mjs (fuente opcional), pilot/route-library.mjs y route-editor.mjs (recuperar campos/paradas), pilot/app.mjs y pilot.css. Sin migración nueva. No reimplementar programación ni ida/regreso.
Contexto/evidencia específicos: docs/REUSABLE_ROUTES.md. Evidencia nueva:7/7 pruebas dirigidasPASS52.025s (dos nuevas de reutilización/aislamiento/paginación + cinco regresiones de ida/regreso); workspace Chromium finalPASS111.636s con error503/reintento y campos conservados, GroundPASS26.405s. Capturas390/1280 inspeccionadas. El recorrido selecciona ruta real, recupera paradas, publica con mismo ID y permite tarifa nueva sin alterar la anterior. Siguiente: recoger suite completa100casos en curso y11recorridos CI; publicar y comprobar health/assets. Ninguna prueba eliminada o debilitada.

## Último cierre
07.07/07.08 software VALIDADA, ad70600; Actions47021697508 verify+deploySUCCESS,98backend+11navegadores. Salud0045_return_pairs/workspace-roundtrip-publish-v1, D1/R2true, pagosdisabled; seis assets exactos y Pages intacto. Evidencia docs/ROUND_TRIPS.md; cierre04902e2. No repetir implementación.

## Límites
171tareas/plan e historia intactos.08.06 pareado recurrente,09.03-PAG, conductores en privados sin departure y aceptación física pendientes. No tocar V1/V2/Pages/datos/infraestructura; pagos reales deshabilitados. Google/correo/SRI externos y Android/GPS nativo pendientes según plan.
