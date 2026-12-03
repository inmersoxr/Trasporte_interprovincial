# Estado operativo — RutasEC

Base funcional verificada en GitHub: e9aced86ba6aeb3921af412963abb3a3e5ae062f (2026-12-02 16:00 Ecuador). Verificar si hay avances posteriores o trabajo local; este resumen se reemplaza inmediatamente al cambiar de tarea, al cierre o al interrumpir. No es historial.

## Ficha de tarea activa: 07.07 / 07.08
Estado: siguiente tarea registrada, diagnóstico listo; implementación aún no confirmada. Programación de ida y regreso.
- Referencia única inicial: docs/ROUND_TRIPS_PLAN.md. Consultar únicamente 07.07/07.08 y sus dependencias en PLAN.md.
- Archivos/símbolos de entrada: pilot/trip-wizard.mjs, /api/pilot/preview/publish, planSchedule. Localizar sus implementaciones y pruebas exactas; expandir solo a dependencias afectadas.
- Reutilizar: publicación existente, slots, ventanas de conductor0044, snapshots de vehículo/asientos y validación de rutas/paradas. No reconstruir asignaciones o inventario.
- Aceptación: dos salidas independientes en una publicación atómica e idempotente; ambos trayectos visibles por dirección; conflictos revierten ambos; QR/asientos independientes; prioridad conductor explícito > temporal > habitual por fecha; regreso posterior a llegada; revisión sin escrituras y formulario preservado ante error. Probar concurrencia, reintento, permisos y móvil/escritorio. Frecuencias/08.06 solo según dependencia comprobada.
- Próximo paso: implementar sobre servicios existentes, con pruebas focalizadas; mantener CI obligatorio. No declarar retorno recurrente validado sin evidencia.

## Dependencia validada más reciente
06.05/06.08: cda82c5/7150342; Actions46967753420 verify/deploy SUCCESS, 93 backend y 11 navegadores; 0044_driver_periods, D1/R2 true, pagos disabled. Último commit documental e9aced86; Actions46969661715 SUCCESS. No reauditar esta entrega salvo cambio/regresión. Evidencia adicional solo por ID en PROGRESS/TESTS.

## Cola y límites (no abrir hasta que corresponda)
- 09.03-PAG: paginación/filtros servidor para >300 salidas; perfiles de conductor de privados sin departure pendientes. Fase06 global abierta.
- Continuar IDs restantes del plan maestro (171 tareas y GROUND); transporte integral y UX antes de turismo. No inferir cierres globales.
- Pruebas físicas con teléfonos/cámaras/GPS/vehículos pendientes; Google/correo/SRI reales requieren configuración; pagos simulados. V1/V2/Pages protegidos y fuera de contexto de la tarea normal.
- Entorno funcional: Cloudflare Standard/Pilot; rama codex/cloudflare-standard-junior. No intervenir en mockups ni revisar sus recorridos por rutina.

## Reanudación
Si HEAD avanzó, consultar solamente el diff/commits posteriores que afecten esta ficha y las primeras líneas de PROGRESS. No repetir el diagnóstico ya documentado. Al cambiar de tarea, sustituir esta ficha por la siguiente (ID, estado, objetivo, archivos/símbolos, dependencias directas, aceptación, evidencia, próximo paso). Los resultados previos se referencian, no se copian. No ampliar contexto por rutina.
