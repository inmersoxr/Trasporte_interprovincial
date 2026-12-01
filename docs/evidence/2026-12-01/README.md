# Capturas de interacción local — 2026-12-01

Viewport390×900 y1280×900 para operadora;390×844 y1280×844 para pasajero. Capturadas por las pruebas Playwright de workspace y Alpha sobre Worker/D1/R2 de Miniflare con datos ficticios aislados. No representan registros de clientes ni una prueba física de vehículos. Las capturas no sustituyen los recorridos de interacción registrados en TESTS.md.

- Operadora: Inicio por familias, agregados persistentes y tres próximas salidas. El mapa base aparece sin tiles porque la prueba intercepta los servicios externos; no hay posiciones de dispositivos en estas capturas y no se dibujan vehículos ficticios. El recorrido posterior comprueba cuatro emisores GPS emulados, separado de una validación física.
- Pasajero: modalidades independientes del vehículo, portada reutilizada, búsqueda y navegación inferior. Las fotografías conservan los créditos de los recursos existentes de RutasEC.

No son una declaración de finalización de todas las pantallas del plan. Ver snapshots2026-12-01-02 y03.

Herramientas empresariales: business-390/business-1280 muestran mantenimiento con el mismo menú de familias. Prueba de interacción de clientes, cobros parciales, empleados, nómina, mantenimiento y cuentas por pagar; datos ficticios locales. El flujo Ground comprueba también que el boleto continúe visible al imprimir y que la navegación se oculte en impresión.

Trip-wizard390/1280: formulario real en Chromium con Worker/D1 temporales; serie semanal elegida, sin escrituras hasta confirmación. Empresas/personas de fixtures, no datos reales de participantes. Capturas no acreditan sensores ni pruebas físicas.

identity-workspace390/1280 y light1280, identity-driver390: dos Premium de identidades distintas, Standard y rol de conductor contra Worker/D1/R2 temporales. Logotipo de un solo color generado en fixture para comprobar recorte/carga/decodificación; no imagen real de una operadora. Mapas sin tiles en esta prueba por bloqueo externo, sin GPS ficticio.

vehicle-owners390/1280: dos propietarios creados por formularios, uno con dos vehículos y otro vinculado al conductor existente. Persistencia y error503 comprobados en Worker/D1 temporales. Unidades/personas son fixtures de prueba; no registros reales de participantes.
