# Estado operativo — RutasEC

Rama codex/cloudflare-standard-junior; checkout /workspace/rutasec-active. Fuente bb0a00a21c4788593bbab31086209f98f0ffc13a. No tocar checkout histórico.

## Metodología vigente
Autorización04dic: bloques funcionales con evidencia compartida, no un ciclo porID. AGENTS actualizado; versiones anteriores archivadas íntegramente. PLAN conserva171IDs y GROUND. docs/EXECUTION_BATCHES.md organiza B1calendario, B2transaccional, B3ejecuciónGPS, B4empresa y B5cierre. docs/context/remaining-task-map.json relaciona76IDs desde08.17, sin declarar completos los95anteriores; carryover fase06privado/personalizado permanece explícito. Pruebas físicas/externas pendientes no bloquean software independiente.

## B1 publicado y validado
09.01–09.12 aceptación software VALIDADA: calendario día/semana/mes, filtros, creación/duplicación contextual, agenda conductor existente reutilizada, paginación sin límite silencioso300, permisos y totales D1.12.18capas empresariales pendiente B4. Sin migraciones.
Evidencia detallada única docs/CALENDAR_EXECUTION.md; capturas reales móvil390/escritorio1280 en docs/evidence/calendar-batch. Local131/131PASS753.553s, cero fallos/omitidas. CI47351723014 verify145105622292 SUCCESS y deploy145110829224 SUCCESS;11navegadores existentes conservados. Health workspace-calendar-v1/schema0048/D1R2true/paymentsdisabled;12assets exactos. Pages SHA6501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17 intacto.
App https://rutasec-web-dev.drbrownlabs.workers.dev/pilot/

## Siguiente bloque
B2transaccional ampliamente implementado y comprobado: reutilizar docs/EXISTING_FUNCTIONAL_COVERAGE.md, no reconstruir ni repetir suites porID. Conservar vehicle-reassignment-seats.test y reservation-preservation.test aunque cobertura solape; corrección documental en FUTURE_SCHEDULE_CHANGES.
B3brechas localizadas: start/finish standard-operations sin lectura odómetro inicial/final/preparación ni guarda transaccional de servicio que cancel ya posee. Reutilizar transactionService, premium_vehicle_profiles y premium_odometer_history; conciliar estimaciónGPS antes de añadir lectura manual para evitar dobleconteo. SoftwareGPS/cola/enlace/aislamiento ya probados.
B4: ausencias/vacaciones ausentes;12.18integración calendario pendiente; facturación preparada no es SRI firmado (falta adaptador además de certificado/config externa). Verificar cálculos específicos sin rehacer módulos empresariales existentes.

## Límites y continuidad
08.17semana real y pruebas de flota/teléfonos/GPS físicos siguen pendientes, sin bloquear desarrollo. No inventar recursos ni sembrar viajes. Preservar V1/V2/Pages, datos e infraestructura; pagos reales/Android/OTA/GPSnativo/PremiumInteligente pospuestos. Google/correo/SRI externos separados. Publicar por conexión propietaria expected_sha; CLIpush denegado no reintentar. Próximo cambio funcional: dirigidas durante desarrollo y regresión completa una vez por bloque; cierre documental actual reutiliza CI válido.
