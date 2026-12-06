# B4 — Gestión empresarial conectada

Estado del incremento: VALIDADA (software). Base9ad445f; conservar toda evidencia de B1/B2/B3. Autorización vigente: continuar todos los bloques y marcar aparte revisión humana/configuración externa.

Incremento12.05/12.18: ausencias/vacaciones sobre empleados existentes, cancelación con auditoría/idempotencia de comandos; permisos shifts.write y aislamiento empresarial. Las guardas D1 rechazan ausencias solapadas, turnos y asignaciones de responsable/conductor vinculados; no cancelan servicios automáticamente. La lectura del calendario incluye turnos, ausencias, mantenimiento y vencimientos comerciales según permisos, sin duplicar datos ni inventar indicadores. Rango y consulta existentes reutilizados. Fechas Ecuador continental; los registros son de gestión, sin cálculo legal de vacaciones, nómina fiscal o IESS.

Migración aditiva0050; módulo empresarial, UI turnos y capa opcional del calendario del workspace. Se conserva rol de conductor, inventario, boletos, GPS y datos históricos. Límites de listados indicados; rangos grandes deben reducirse cuando la respuesta advierta truncamiento. Listado de ausencias paginado por200, sin truncamiento silencioso. Las capas empresariales muestran el periodo de toda la empresa; los filtros de viajes no se presentan como filtros de ausencias. Asignaciones privadas sin salida conservan arrastre separado para el siguiente incremento.

Dirigidas actuales: absences.test PASS con persistencia, reintento, otra empresa, conflictos ida/vuelta y carrera ausencia/turno; enterprise existente PASS. Navegador empresarial ampliado PASS17.776s: fallo503 conserva formulario, guarda vacaciones, muestra capa del calendario y comprueba overflow360/390/1280; capturas docs/evidence/company-batch. Pendientes: dirigidas de asignación/alcance restante, regresión completa y CI/deploy del hito. No certificar software no probado ni aceptación física.

Reutilización restante B4: gastos/AR/AP/nómina interna/liquidaciones/reportes existentes con pruebas enterprise/finance/premium. Reconciliar concretamente12.08/11/14/15/17; documentos fiscales preparados no son SRI autorizado. Adaptador/firma e integración SRI siguen pendientes de implementación y configuración segura externas. Nunca activar pagos reales ni fabricar autorizaciones.

Siguiente: terminar B4 y arrastres de asignaciones privadas; después B5 integral. H8/semana real/vehículos/teléfonos/cámaras y revisión Senior quedan PENDIENTE humana cuando corresponda, sin detener trabajo independiente. Preservar V2/Pages/main. Rollback: Worker previo conserva las tablas aditivas; no restaurar ni borrar D1. Misma infraestructura, sin servicio de pago nuevo.


## Liquidaciones12.11
Brecha concreta corregida: distribución del neto a fichas de propietarios/conductores de la misma empresa. Tabla aditiva0051 con nombre histórico, importes internos, saldo atómico y anulaciones trazables solo en borrador; no borrado de eventos. Aprobación con CAS de comando protege carreras. No inventa porcentajes contractuales ni transfiere dinero. Dirigidas settlement-allocations PASS8.575s (carrera de saldo, aislamiento, snapshot, anulación persistente y cierre); enterprise+distribución3PASS15.288s tras CAS. UI y regresión general pendientes.


## Evidencia del hito listo para CI
Navegador empresarial completo PASS18.827s/19.538s total: distribución por beneficiario guardada y recuperada desde servidor, vacaciones con conservación tras503, capa del calendario y capturas360/390/1280. Se corrigió la espera del fixture tras refresco, sin quitar aserciones. company-report PASS8.559s: ingresos5000, costes3700 (3000unidad+700comunes), gasto vinculado contado una vez, cobro parcial no duplica ingreso, anulación del documento independiente reduce costes a1700. Regresión completa138casos en curso; fuente/CI/deploy aún pendientes.


## Publicación comprobada
Fuente ebb959d037f9619d4a14fe2b04d3ff753bfab68f. [Actions47441613095](https://github.com/inmersoxr/Trasporte_interprovincial/actions/runs/47441613095): verify145420512258 y deploy145424684954 SUCCESS; restore-check omitido según configuración, sin restaurar datos. Local138/138PASS778.818s; CI138/138PASS207.828s y11suites navegador. Health company-calendar-v1/schema0051_settlement_allocations, D1/R2true y pagosdeshabilitados.15assets exactos al build; Pages200/hash6501902df42be61272f04db290942d957bfa7cbfbcd1285e3a50b8f583df5c17 intacto. Evidencia [deployment.json](evidence/company-batch/deployment.json). No se sembraron registros remotos, ni se modificaron V2/Pages/main o infraestructura.

12.05/12.11/12.18: aceptación software del incremento validada;12.08/12.17 cálculos de gestión reconciliados con prueba exacta.12.14SRI sigue BLOQUEADA por integración/firma/configuración y revisión fiscal; preparación actual no es factura autorizada. Nómina interna conserva alcance previo, no certifica obligaciones legales. B5 integral espera cerrar11.13(novedades operativas) y arrastres de perfiles en privados. No se certifican H8/carretera/teléfonos ni revisión Senior. Cierre documental reutiliza CI sin otra regresión.
