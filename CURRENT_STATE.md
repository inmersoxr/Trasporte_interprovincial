# Estado operativo — RutasEC

Base fuente de7b5a57f1aa0178dbe79c100dcdc31956cd001f; rama codex/cloudflare-standard-junior, checkout /workspace/rutasec-active. No tocar checkout histórico. Ficha reemplazable.

## Activa08.15 — Cambiar futuras instancias sin alterar finalizadas
PENDIENTE. Dependencia08.14 cerrada. Criterio directo PLAN: modificar futuras instancias sin alterar finalizadas, con permisos, persistencia y evidencia verificable. Reutilizar calendarios, grupos/pares0048, operaciones de cambios y drivers; no recrear programación. Inspeccionar únicamente alcance de actualización futura existente y UI contextual. Conservar reservas/asientos/boletos, historial y servicios en curso/finalizados;08.16 validará conservación específicamente después. Ninguna implementación08.15 todavía.
Fuentes: standard-recurring.mjs, standard-program-groups.mjs, standard-changes.mjs/standard-driver-reassignment.mjs, schedule-operations/drivers/return-renewal, pilot/schedule-templates.mjs y departure-editor.mjs; encontrar símbolos mediante rg. Tests recurring/returns/service-changes/driver-periods/workspace. Nuevo endpoint solo si no existe equivalente. Decidir política de modificación con vista previa sin escrituras y validación transaccional, evitando tocar otras empresas o instancias históricas. Mantener copia08.13 y cambio/cancelación individual08.14.
Siguiente: criterio08.15 y auditoría acotada; reutilizar, implementar, probar/UI/capturas/suites normales, evidencia única y commit/CI/deploy público. No reabrir auditorías generales ni módulos cerrados.

## Último cierre08.14
08.14 VALIDADA(software): fuentede7b5a57f1aa0178dbe79c100dcdc31956cd001f / Actions47234124481 verify144708597374 y deploy144712228085 SUCCESS;126backend+11navegadores. Local126/126PASS748.195s; CI126/126PASS131.964s; workspace final117.603s.0048/workspace-instance-changes-v1/D1/R2true/paymentsdisabled/nueve assets exactos/Pages intacto. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md.
Edición existente reutilizada; nuevo menú Cancelar salida con diálogo de alcance individual, error503/reintento y revisión optimista. Cancelación exige trips.write precheck/batch; recurring_stop añade guarda de capacidad. Sin migración/infra nueva. Dos dirigidasPASS34.724s; carrera admin→conductor asignado rechazada dentro D1, otras fechas/calendario/QR/tarifa conservados. Once navegadores localesPASS; capturas390/1280 docs/evidence/08.14 e interacción360/390/1280. Rollback versión anterior de app, sin restaurar datos.
08.13 fuente4b020d64ad1431c20cb50d25a18ebc2999fa7353 validada/desplegada, evidencia docs/GROUP_SCHEDULE_TEMPLATES.md; no repetir auditoría.

## Límites
171tareas/GROUND/historia intactos. V1/V2/Pages/datos/infra protegidos; pagos reales deshabilitados.09.03-PAG, privados sin departure y pruebas físicas pendientes. No certificar teléfonos, cámaras, GPS o cuatro vehículos reales con fixtures. Google/correo/SRI externos según configuración; Android/OTA/GPS nativo y Premium Inteligente pospuestos. Publicar conexión propietaria con expected_sha; no reintentar CLI denegado. No restaurar datos sin autorización.
