# Herramientas empresariales — misma aplicación


##02.02–02.06 — continuidad de familias en gestión empresarial

Reutilizados business, company/access y navegación existente; workspace-navigation centraliza las cinco familias y el filtrado por capacidades. Ventas/contactos/finanzas/reportes/remuneraciones se organizan en Gestión; empleados/turnos en Equipo; GPS/mantenimiento en Flota. Las opciones locales se muestran como navegación secundaria de la familia actual; las categorías únicas no añaden un botón redundante. Header/nav persistentes y listas con scroll interno; se preserva posición al actualizar y se restablece al cambiar sección. Se conserva impresión de boletos y colores empresariales. No hay otra app, membresía ni base de datos.

LocalPASS: recorrido empresarial14.2s por navegación real entre familias, clientes, cobro parcial, empleados, nómina, mantenimiento y cuentas por pagar; equipo17.5s por roles/invitación/revocación; Ground15.9s con venta web/ventanilla/privada e impresión del boleto. Viewports360/390/1280 sin desbordamiento del documento, una sola familia activa. Capturas en docs/evidence/2026-12-01/business-390.webp y business-1280.webp. Sin migración DB. Publicación/CI pendientes de este incremento.

Pasajero ya desplegado: fdce8743948c85dc48be54ada24b19b27f0589e1,Actions46706624544 verify/deploySUCCESS; asset navigation.mjs idéntico al fuente. Ajuste de ventas8406e82cbf00eb70df5fc7b5520af2e647337d16,Actions46707790953 verify/deploySUCCESS. Mantener pagos simulados y V1/V2/Pages intactos.

Siguiente diferencia de referencias: Crear viaje progresivo, salida/llegada, frecuencias y vista previa reutilizando programación; no declarar02/07/08 completas por la entrega de navegación.
