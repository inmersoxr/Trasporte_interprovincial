# Correspondencia de la especificación vigente con el plan maestro

Fecha:2026-11-25. Fuente: NEXT_PHASE_SPEC.md. No sustituye PLAN.md ni crea una segunda lista de tareas. El bloque1 es el siguiente trabajo asignado después de cerrar la integración de equipo en curso. Los demás bloques conservan sus dependencias y las referencias gráficas pendientes del propietario.

| Bloque | IDs existentes | Reutilización y diferencia por completar |
| --- | --- | --- |
| 1. Demo nacional funcional | 00.02–00.05,03.01–03.06,05.01–05.11,07.01–07.10,08.01–08.16,10.01–10.11,13.04,13.12 | Carrusel/fotos/búsqueda reales de la web existente; falta conjunto nacional nuevo, etiquetado, aislado y restablecible y sus relaciones verificadas. No confundir fixtures locales de pruebas con datos desplegados. |
| 2. UX integral | 02.01–02.07,04.15,09.08–09.11,13.13–13.14 | Reutilizar navegación, controles, formularios y permisos; consolidar las cinco familias y pantallas ajustadas al viewport después de recibir referencias. No afirmar aceptación visual definitiva. |
| 3. Calendario único | 09.01–09.07,06.07,08.14–08.16 | Agenda Hoy/Semana y filtros existentes; faltan calendario mensual y navegación contextual completa con modificaciones conservadoras. |
| 4. Vehículos y asientos | 05.03–05.07,10.02–10.03,GROUND3 | Reutilizar layout persistente, snapshot de salida, pisos y estados; completar siluetas superiores reconocibles y comprobar todos los estados sobre inventario real. |
| 5. Onboarding | 01.01–01.10,03.01–03.06,05.02–05.07,07.01 | Registro piloto y creación de empresa existentes; falta recorrido conversacional con guardado y recuperación. No bloquear publicación por flota completa o invitaciones. |
| 6. Cuentas relacionadas | 04.01–04.18,05.02,05.08–05.10 | Trabajo de equipo en integración: roles múltiples, invitación vinculada, WhatsApp y revocación. Falta Dar acceso desde cada ficha y perfil de propietario independiente. |
| 7. Viajes | 06.01–06.10,07.01–07.10,08.01–08.16 | Reutilizar publicación y recurrencia diaria/semanal/mensual. Completar retorno, varios recursos, cambios por periodo/serie y creación contextual conservando formulario. |
| 8. Validación | 10.01–10.11,11.01–11.17,13.01–13.17 | Automatización ya existente no sustituye cuatro vehículos reales, sensores, cámaras ni conexiones independientes. Mantener esas evidencias pendientes hasta realizarlas. |
| 9. Manuales posteriores | 13.17 y entregables de cierre de PLAN.md | Solo después de validar la aplicación: tres manuales con capturas de funciones reales. No redactar como terminado lo pendiente. |

## Auditoría inicial del bloque1 (00.02)

- `cloudflare-dev/standard/home-template.mjs` y `search.mjs`: portada cinematográfica con cinco destinos, fotografías, pausado/accesibilidad y búsqueda por ciudad/fecha/pasajeros/tipo/modalidad. Reutilizar; no reconstruir ni copiar registros de Pages.
- `standard-catalog.mjs`: consulta D1 y disponibilidad por segmento; `standard-reservations.mjs`, `standard-boarding.mjs` y módulos de operación ya conectan reservas, boletos y embarque. Mantener estas reglas para el demo funcional.
- `premium-profiles.mjs`, `standard-company-identity.mjs`: perfiles/identidad/R2 existentes; reutilizar medios publicados y autorización.
- `standard-pilot.mjs`, `standard-recurring.mjs`: recursos, publicación y recurrencia reutilizables. No crear publicaciones predeterminadas en empresas reales.
- `operators.data_scope`: Alpha y QA existentes. QA está correctamente excluido del catálogo público; no habilitar globalmente ALLOW_DEVELOPMENT_AUTH para publicar datos ficticios. Necesita clasificación explícita del nuevo conjunto de demostración y filtro de entorno, preservando autenticación normal.
- Los propietarios con ficha independiente aún no están implementados: el rol vehicle_owner y su alcance no sustituyen la entidad de propietario. Dependencia05.01/05.08 antes de declarar completo el conjunto relacional del demo.
- Los fixtures de tests viven en Miniflare temporal. No hay evidencia de que constituyan un demo nacional persistente publicado.

## Diseño de aislamiento a implementar y verificar

Una sola base/código y servicios existentes. Registro explícito de empresas pertenecientes al conjunto demo; catálogo demo etiquetado y separado de empresas reales. Sin credenciales compartidas ni altas públicas con privilegios; acceso a administración por membresías individuales. Reset autorizado y auditado únicamente del conjunto identificado: archivar/cancelar instancias demo según reglas, conservar compras/historial de participantes y no borrar empresas reales. Fechas renovables con publicación idempotente. Ninguna coordenada generada como si fuera GPS. Estos son criterios de implementación pendientes, no capacidades certificadas.
