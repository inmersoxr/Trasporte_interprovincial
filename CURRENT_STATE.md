# Estado operativo — RutasEC

Actualizado desde la rama funcional al commit `e9aced86ba6aeb3921af412963abb3a3e5ae062f` (2026-12-02 16:00 Ecuador). Este resumen es reemplazable, no acumulativo. Verificar HEAD y trabajo local antes de continuar; si hay avances posteriores, prevalecen evidencias y decisiones nuevas verificadas.

## Próxima tarea
- 07.07/07.08: programación de ida y retorno, [docs/ROUND_TRIPS_PLAN.md](docs/ROUND_TRIPS_PLAN.md). Reutilizar publicación, slots, ventanas de conductor e inventario; revisar dependencias y criterios en PLAN.md, sin reimplementar lo validado.
- No cerrar globalmente fase06; quedan integración de perfiles con servicios privados sin departure y 09.03-PAG (paginación/filtro servidor, >300 salidas).
- Continuar transporte y UX completo; turismo, hospedajes y experiencias después. Preservar las 171 tareas y GROUND.

## Último estado confirmado en registros
- 06.05/06.08: asignaciones pendientes/conductor habitual, cda82c5 y 7150342. Actions 46967753420 verify/deploy SUCCESS; 93 pruebas backend y 11 recorridos navegador; esquema 0044_driver_periods, D1/R2 true, pagos disabled, assets exactos. Último commit documental e9aced86; Actions 46969661715 SUCCESS.
- 06.02/06.04/06.07: periodos temporales de conductor e561e7b (funcional 740bd3d), Actions 46961760192; 92 backend, 11 navegadores; 0044. Conductor por salida tiene prioridad sobre temporal y habitual.
- Reasignación individual d973af6 / Actions 46950868266, esquema 0043; preservar reservas, QR e historial.
- Ficha integral vehículo 2f3fc6e / Actions 46778028281; propietarios e08c683 / 46774329861; identidad d0d0ff1 / 46772022169; creación/recurrencia 2be3b82; equipo 82f6987 / 45659303511.
- Navegación de cinco familias y pasajero por pantallas desplegadas según PROGRESS/PROJECT_MEMORY; referencias 2026-12-01. No certificar aceptación visual integral ni fases completas.
- Circuito presentación S0/P0–P4 y GROUND software reutilizables, no resultado comercial definitivo. No volver a las instrucciones de presentación del 24 de noviembre como prioridad actual.

## Pendientes y límites
- Validación real en teléfonos, cámaras, vehículos y GPS; GPS web requiere navegador visible. No equivalen a fixtures.
- Google/correo/SRI reales sujetos a configuración; pagos deshabilitados/simulados. No declarar producción comercial.
- Pendientes restantes: programación recurrente integral, retorno, calendario, validación de escala, onboarding, UX transversal, gestión y aceptación integral según IDs del plan; determinar estado individual por evidencia, no inferir cierre de fases.
- V1/V2/Pages y datos intactos; código/DB existentes, aislamiento multiempresa.

## Entornos y consulta
- Pasajero: https://rutasec-web-dev.drbrownlabs.workers.dev/standard/
- Operadora: https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/
- Demo: https://inmersoxr.github.io/Trasporte_interprovincial/
- Último encabezado de PROGRESS.md, commits posteriores, TESTS por ID y snapshots pertinentes. No cargar todos los registros por rutina.
- Ver [índice de contexto](docs/context/INDEX.md) para las referencias por módulo. Actualizar este resumen tras cada hito comprobado; conservar pruebas, bloqueos y siguiente paso.
