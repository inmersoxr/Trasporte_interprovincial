# Dashboard — ventas y accesos


##02.02 — accesos de ventas y totales coherentes

Revisión del mapa de navegación: Ventas de oficina vuelve a estar explícitamente en Gestión → Clientes y finanzas, además del indicador de Inicio. El total diario suma reservas de pasajes y servicios personalizados confirmados/en curso/finalizados, con permisos y empresa correctos; no cuenta ofertas sin aceptar ni ventas de otra operadora. Pruebas locales4/4PASS: solicitud/ofertas/selección personalizada real en Worker,13000centavos en la empresa elegida y0en la otra, permisos de métricas, circuito compartido y notificaciones. Sin migración DB ni pagos reales. Despliegue pendiente de CI de este ajuste.
