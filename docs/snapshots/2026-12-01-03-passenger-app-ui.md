# Pasajero — pantallas de aplicación


## Operadora: publicación verificada — 2026-12-01

Commit11742447ed4aac2d7d9e37faf8559f6c3ba5210c;Actions46703973491 verifySUCCESS y deploySUCCESS.84 pruebas y11 recorridos de navegador. Asset /pilot/dashboard.mjs idéntico al fuente; healthD1/R2true, schema0040, pagosdisabled. URL:https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/. Sin migraciones ni datos públicos creados por las pruebas. Mantener pendientes el resto de02 y las pruebas físicas.


##02.02/02.05 — pasajero por pantallas (EN PRUEBAS de publicación)

Inicio con portada/carrusel existentes, modalidades Compartido/Privado/Personalizado y filtro de vehículo independiente. Resultados en pantalla separada, con Cambiar búsqueda y filtros conservados; no una lista debajo de toda la portada. Menú inferior Inicio/Mis viajes/Seguridad/Operadores/Cuenta. Cabecera y navegación persistentes, scroll interno. Se elimina el destino Explorar redundante y se reutilizan registro, sesiones, búsqueda D1, reservas, pagos simulados, boletos/QR, perfiles y GPS existentes. Service worker incorpora iconos usados por la pantalla. Durante una búsqueda las listas antiguas quedan inertes para no abrir selecciones desactualizadas.

Pruebas locales: Alpha43.1sPASS (modalidades, búsqueda vacía y válida, resultados separados, Google simulado al comprar, compra y recuperación entre sesiones, QR/embarque, navegación/historial, privado personalizado); Ground16.9sPASS (bus dos pisos, asiento70, inventario compartido de ventanilla, filtro y compra de vehículo completo desde Privado, dos pasajeros con dos QR individuales); presentación31.3sPASS; cache/assetsPASS. Se corrigió una entrada duplicada de historial al salir de Operadores. La prueba privada se corrigió para exigir dos QR, uno por pasajero, sin cambiar la implementación. Capturas360/390/1280 revisadas y evidencia móvil/escritorio guardada en docs/evidence/2026-12-01/.

Pendiente ejecutar CI/desplegar este incremento. No declarar02 completo: armonizar herramientas empresariales, Crear viaje y restantes pantallas según referencias; completar transporte antes de turismo. Ninguna prueba automatizada equivale a cámara/GPS físicos.
