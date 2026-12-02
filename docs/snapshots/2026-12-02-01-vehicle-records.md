# Ficha de vehículo: kilómetros y documentos

##05.03–05.07 — ficha de vehículo, kilometraje y documentos

Auditoría/reutilización: premium_vehicle_profiles, premium_odometer_history, trigger de kilometraje creciente y documentos privados/R2 ya existían; faltaba conectarlos a la ficha principal de Flota. Se reutilizan sin crear tablas ni otra fuente de kilometraje. Campo opcional de kilómetros reales declarados: vacío no inventa0; actualización conserva el próximo mantenimiento e historial, y si el kilometraje disminuye se revierte toda la edición del vehículo. Dashboard y ficha leen el mismo registro que mantenimiento.

Matrícula, cobertura/seguro y revisión se cargan desde su grupo contextual en la misma ficha, con reglas de tipo/tamaño/vencimiento existentes y enlaces privados a lo guardado. Foto existente se carga/decodifica en la lista. Error durante un documento posterior permite reintentar sin duplicar vehículo ni cargas ya completadas; cambiar un archivo genera una nueva clave de carga. Vencimientos nuevos solo aparecen cuando se selecciona reemplazo. La revisión documental sigue siendo distinta de la autorización de cuenta.

Estado operativo reutiliza el backend existente. Disponible/mantenimiento/fuera de servicio/pendiente se gestionan en Datos adicionales; la ficha los muestra y Crear viaje solo ofrece vehículos activos. Se conserva la opción de alta en línea y no se añaden prerequisitos de cuentas de conductores.

UX: frameResourceForm comparte cabecera y acciones persistentes entre fichas de vehículo, conductor y propietario; campos con scroll interior, sin perder Cerrar/Guardar. Capturas390/1280 revisadas en docs/evidence/2026-12-02. No cambia navegación general ni módulos de reservas/pagos/QR/GPS.

Pruebas focalizadas5/5PASS34.4s: recursos, gestión empresarial, kilometraje creciente/calendario Premium y propietarios. Verificación atómica de rollback del modelo si disminuyen km, conservación del umbral de mantenimiento y secuencia12000/12500/14000 en el mismo historial. Navegador identidad+workspace2/2PASS89.0s; frame finalGround17.9s yworkspace75.6sPASS; corrección de camposhidden comprobada17.8sPASS. Recorrido finalGround20.4sPASS: año/km/foto+3documentos,503antes del alta y503posterior en seguro, reintento con un vehículo y cuatro archivos únicos, decodificación de foto, ficha recargada con km/enlaces, cabecera/Guardar visibles390/1280, mantenimiento excluido del selector y reactivación, compra/ventanilla/QR. El caso de filtro esperaba el montaje del selector antes de contar opciones; se conserva la aserción, sin cambiar producto por una lectura prematura del test.

Sin migración nueva: esquema0042. Publicación de este incremento pendiente de Actions. No cerrar pruebas físicas ni fases05/11/13 por capturas o coordenadas emuladas. Próxima diferencia del plan: asignaciones temporales y prioridad de conductor por periodo/viaje, conservando todo el historial. La limpieza de etiquetas sigue siendo secundaria.

##Corrección de verificaciónCI — fichas de vehículo

Actions46776527339:88/88tests de backendPASS, comprobación de navegador detenida en workspace porque esperaba texto exacto Conductor1 y la ficha ahora presenta Conductor1·Disponible. Deploy se omitió, por lo que la publicación funcional sigue en e08c683 con0042. Se actualiza la aserción en la fila del vehículo para comprobar nombre+estado y se añade lectura D1 del default_driver_id; no se omite ninguna validación. Regresión focalizada3/3PASS122.9s (workspace76.8s,Equipo16.8s,presentación26.9s). Nuevo commit/re-ejecuciónCI pendientes.
