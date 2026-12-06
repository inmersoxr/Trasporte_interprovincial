# Anexo de la auditoría · PLAN y GROUND

Cada fila conserva el ID y el título del plan maestro. Las pruebas de cabecera son el índice de evidencia del bloque. «Con evidencia de bloque» indica cobertura trazable agrupada, con los límites de la auditoría y de la aceptación anterior. Las excepciones identifican criterios con evidencia parcial, ambiente de piloto o comprobación externa pendiente. [Criterios y dependencias originales](../PLAN.md) · [Auditoría integral](CONECTA_AUDITORIA_INTEGRAL.md) · [Aceptación y control físico](FINAL_ACCEPTANCE.md).

## 00 · Auditoría, arquitectura y recuperación

[Evidencia del bloque](TRANSPORT_SECURITY_AUDIT.md) · [Prueba de referencia](../cloudflare-dev/tests/recovery.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 00.01 | Auditar repositorio y arquitectura | Con evidencia de bloque. |
| 00.02 | Inventariar módulos y funcionalidades | Con evidencia de bloque. |
| 00.03 | Auditar base de datos, endpoints y persistencia | Con evidencia de bloque. |
| 00.04 | Clasificar funcionalidades operativas, parciales y pendientes | Con evidencia de bloque. |
| 00.05 | Comprobar despliegue actual | Comprobación pública de Pages, API y activos en la auditoría integral. |
| 00.06 | Establecer punto de restauración | Recuperación nativa registrada y restauración local de prueba. Falta ensayo remoto medido. |

## 01 · Identidad, acceso y operadora

[Evidencia del bloque](H1_PILOT_ACCESS.md) · [Prueba de referencia](../cloudflare-dev/tests/pilot-access.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 01.01 | Registro por teléfono o correo y contraseña | Piloto habilitado. En Pages, Google y correo desactivados en la consulta pública. Posesión de teléfono pendiente. |
| 01.02 | Teléfono con código internacional prioritario | Piloto habilitado. En Pages, Google y correo desactivados en la consulta pública. Posesión de teléfono pendiente. |
| 01.03 | Verificación temporalmente desactivada en piloto | Piloto habilitado. En Pages, Google y correo desactivados en la consulta pública. Posesión de teléfono pendiente. |
| 01.04 | Seguridad de contraseñas y sesiones | Sesión y contraseñas cubiertas en software. Falta MFA para privilegios administrativos. |
| 01.05 | Inicio y cierre de sesión | Con evidencia de bloque. |
| 01.06 | Creación de operadora | Con evidencia de bloque. |
| 01.07 | Administrador principal de la organización | Con evidencia de bloque. |
| 01.08 | Premium completo por configuración de piloto | Plan piloto configurable. La segmentación comercial requiere revisión. |
| 01.09 | Persistencia desde otro dispositivo | Sesiones independientes comprobadas. Prueba con dispositivos reales pendiente. |
| 01.10 | Desplegar versión funcional H1 | Con evidencia de bloque. |

## 02 · Interfaz y accesibilidad

[Evidencia del bloque](UI_REFERENCES_2026-12-01.md) · [Prueba de referencia](../cloudflare-dev/tests/pilot-circuit.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 02.01 | Auditoría visual de interfaces | Cubierta por la evidencia de interfaz; navegación de turismo parcialmente equivalente a V2. |
| 02.02 | Navegación principal y contextual | Cubierta por la evidencia de interfaz; navegación de turismo parcialmente equivalente a V2. |
| 02.03 | Jerarquía y componentes reutilizables | Cubierta por la evidencia de interfaz; navegación de turismo parcialmente equivalente a V2. |
| 02.04 | Eliminar controles redundantes | Cubierta por la evidencia de interfaz; navegación de turismo parcialmente equivalente a V2. |
| 02.05 | Navegación móvil | Con evidencia de bloque. |
| 02.06 | Administración de escritorio | Con evidencia de bloque. |
| 02.07 | Accesibilidad, legibilidad y adaptación | Navegación y tamaños probados. Falta aceptación amplia con tecnologías de asistencia. |

## 03 · Identidad y fichas empresariales

[Evidencia del bloque](OPERATOR_PUBLIC_PROFILES.md) · [Prueba de referencia](../cloudflare-dev/tests/company-identity.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 03.01 | Nombre y descripción | Con evidencia de bloque. |
| 03.02 | Logotipo y banner | Identidad de transporte implementada. Paridad transversal de marca turística parcial. |
| 03.03 | Fotografías | Identidad de transporte implementada. Paridad transversal de marca turística parcial. |
| 03.04 | Colores corporativos | Identidad de transporte implementada. Paridad transversal de marca turística parcial. |
| 03.05 | Perfil público | Con evidencia de bloque. |
| 03.06 | Persistencia y sincronización | Con evidencia de bloque. |

## 04 · Equipo y permisos

[Evidencia del bloque](OPERATOR_WORKSPACE.md) · [Prueba de referencia](../cloudflare-dev/tests/organization-team.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 04.01 | Membresías empresariales | Con evidencia de bloque. |
| 04.02 | Administrador principal | Con evidencia de bloque. |
| 04.03 | Administrador de operaciones | Con evidencia de bloque. |
| 04.04 | Conductor | Con evidencia de bloque. |
| 04.05 | Agente de ventas | Con evidencia de bloque. |
| 04.06 | Propietario de vehículos | Con evidencia de bloque. |
| 04.07 | Responsable de flota | Con evidencia de bloque. |
| 04.08 | Contabilidad y finanzas | Con evidencia de bloque. |
| 04.09 | Múltiples roles por usuario | Con evidencia de bloque. |
| 04.10 | Permisos y alcance de recursos | Con evidencia de bloque. |
| 04.11 | Equipo y accesos | Con evidencia de bloque. |
| 04.12 | Invitaciones individuales temporales revocables de un uso | Con evidencia de bloque. |
| 04.13 | Compartir invitación por WhatsApp | Integración de enlace de invitación. Validación con WhatsApp y equipos reales pendiente. |
| 04.14 | Aceptar con cuentas nuevas y existentes | Con evidencia de bloque. |
| 04.15 | Interfaz adaptada a roles | Roles de transporte comprobados. La experiencia empresarial turística aún es desigual por categoría. |
| 04.16 | Vista previa de roles sin suplantación | Con evidencia de bloque. |
| 04.17 | Modificar y revocar accesos | Con evidencia de bloque. |
| 04.18 | Aislamiento de usuarios y organizaciones | Con evidencia de bloque. |

## 05 · Flota y propietarios

[Evidencia del bloque](GROUND_TRANSPORT.md) · [Prueba de referencia](../cloudflare-dev/tests/vehicle-owners.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 05.01 | Registrar propietarios | Con evidencia de bloque. |
| 05.02 | Registrar conductores antes o después de sus cuentas | Con evidencia de bloque. |
| 05.03 | Ficha de vehículo | Con evidencia de bloque. |
| 05.04 | Placa, marca, modelo, año y tipo | Con evidencia de bloque. |
| 05.05 | Fotografías | Con evidencia de bloque. |
| 05.06 | Capacidad y distribución de asientos | Con evidencia de bloque. |
| 05.07 | Kilometraje, documentos y estado | Con evidencia de bloque. |
| 05.08 | Vincular propietarios y vehículos | Con evidencia de bloque. |
| 05.09 | Propietario con múltiples vehículos | Con evidencia de bloque. |
| 05.10 | Propietario que también conduce | Con evidencia de bloque. |
| 05.11 | Información relacionada en ficha | Con evidencia de bloque. |
| 05.12 | Validar cuatro vehículos reales | Aceptación física pendiente. El software piloto usa datos de demostración. |

## 06 · Conductores y asignación

[Evidencia del bloque](OPERATION_COMPLETION.md) · [Prueba de referencia](../cloudflare-dev/tests/driver-periods.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 06.01 | Conductor habitual | Con evidencia de bloque. |
| 06.02 | Asignaciones temporales | Con evidencia de bloque. |
| 06.03 | Asignación por viaje | Con evidencia de bloque. |
| 06.04 | Prioridad automática de asignaciones | Con evidencia de bloque. |
| 06.05 | Asignaciones pendientes | Asignaciones pendientes representadas en software; falta operación de una semana real. |
| 06.06 | Conflictos de horarios | Con evidencia de bloque. |
| 06.07 | Cambios por viaje, día, semana o periodo | Con evidencia de bloque. |
| 06.08 | Modificar conductor habitual | Con evidencia de bloque. |
| 06.09 | Reasignación desde vehículo o viaje | Con evidencia de bloque. |
| 06.10 | Conservar reservas, boletos e historial | Con evidencia de bloque. |

## 07 · Viajes individuales y ruta

[Evidencia del bloque](TRIP_PLANNING.md) · [Prueba de referencia](../cloudflare-dev/tests/roundtrip.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 07.01 | Formulario Crear viaje | Con evidencia de bloque. |
| 07.02 | Rutas reutilizables | Con evidencia de bloque. |
| 07.03 | Origen, destino, fechas y horarios | Con evidencia de bloque. |
| 07.04 | Recuperar vehículo | Con evidencia de bloque. |
| 07.05 | Recuperar conductor asignado | Con evidencia de bloque. |
| 07.06 | Tarifa y disponibilidad | Con evidencia de bloque. |
| 07.07 | Generar ida y retorno | Con evidencia de bloque. |
| 07.08 | Registros independientes por trayecto | Con evidencia de bloque. |
| 07.09 | Publicar viajes individuales | Con evidencia de bloque. |
| 07.10 | Aparición en marketplace y perfil | Con evidencia de bloque. |

## 08 · Programación recurrente

[Evidencia del bloque](RECURRING_INSTANCE_CHANGES.md) · [Prueba de referencia](../cloudflare-dev/tests/recurring-instance-changes.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 08.01 | Plantillas reutilizables | Con evidencia de bloque. |
| 08.02 | Recurrencia diaria, semanal y mensual | Con evidencia de bloque. |
| 08.03 | Días e intervalos | Con evidencia de bloque. |
| 08.04 | Uno o varios vehículos | Con evidencia de bloque. |
| 08.05 | Horario individual por vehículo | Con evidencia de bloque. |
| 08.06 | Ida y retorno | Con evidencia de bloque. |
| 08.07 | Recuperar conductores | Con evidencia de bloque. |
| 08.08 | Vista previa de generación | Con evidencia de bloque. |
| 08.09 | Conflictos y asignaciones pendientes | Conflictos e informes de vista previa comprobados. La operación sobre unidades reales sigue pendiente. |
| 08.10 | Evitar duplicados | Con evidencia de bloque. |
| 08.11 | Viajes individuales desde plantilla | Con evidencia de bloque. |
| 08.12 | Publicación masiva | Con evidencia de bloque. |
| 08.13 | Duplicar programación | Con evidencia de bloque. |
| 08.14 | Cambiar o cancelar instancia | Con evidencia de bloque. |
| 08.15 | Cambiar futuras instancias sin alterar finalizadas | Con evidencia de bloque. |
| 08.16 | Conservar reservas al modificar | Con evidencia de bloque. |
| 08.17 | Programación semanal real del piloto | Aceptación física pendiente. El software piloto usa datos de demostración. |

## 09 · Calendario y jornada

[Evidencia del bloque](CALENDAR_EXECUTION.md) · [Prueba de referencia](../cloudflare-dev/tests/operation-calendar.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 09.01 | Calendario diario | Con evidencia de bloque. |
| 09.02 | Vistas semanal y mensual | Con evidencia de bloque. |
| 09.03 | Filtros contextuales | Con evidencia de bloque. |
| 09.04 | Detalles desde calendario | Con evidencia de bloque. |
| 09.05 | Crear y modificar desde calendario | Con evidencia de bloque. |
| 09.06 | Reasignar, duplicar y cancelar | Con evidencia de bloque. |
| 09.07 | Ocupación y estado | Con evidencia de bloque. |
| 09.08 | Mi jornada | Con evidencia de bloque. |
| 09.09 | Vista Hoy | Con evidencia de bloque. |
| 09.10 | Mi semana | Con evidencia de bloque. |
| 09.11 | Próximo viaje y acción | Con evidencia de bloque. |
| 09.12 | Sincronizar cambios administrativos | Cambios persistidos en sesiones independientes. Aceptación física pendiente. |

## 10 · Reservas y embarque

[Evidencia del bloque](TRANSPORT_SECURITY_AUDIT.md) · [Prueba de referencia](../cloudflare-dev/tests/boarding.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 10.01 | Auditar y reutilizar reservas | Con evidencia de bloque. |
| 10.02 | Disponibilidad por viaje | Con evidencia de bloque. |
| 10.03 | Selección de asientos | Con evidencia de bloque. |
| 10.04 | Pagos simulados | Pagos simulados. Health mantiene pagos deshabilitados. |
| 10.05 | Prevenir doble reserva atómicamente | Con evidencia de bloque. |
| 10.06 | Boletos QR individuales | Con evidencia de bloque. |
| 10.07 | Manifiesto | Con evidencia de bloque. |
| 10.08 | Escaneo QR | Reglas de embarque cubiertas en software. Falta validación física por proveedor y dispositivo. |
| 10.09 | Rechazar boleto de otro viaje | Reglas de embarque cubiertas en software. Falta validación física por proveedor y dispositivo. |
| 10.10 | Impedir doble embarque | Reglas de embarque cubiertas en software. Falta validación física por proveedor y dispositivo. |
| 10.11 | Sincronizar pendientes y embarcados | Reglas de embarque cubiertas en software. Falta validación física por proveedor y dispositivo. |

## 11 · Ejecución y GPS

[Evidencia del bloque](SERVICE_EXECUTION.md) · [Prueba de referencia](../cloudflare-dev/tests/service-execution.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 11.01 | Kilometraje inicial | Con evidencia de bloque. |
| 11.02 | Confirmar vehículo y preparación | Con evidencia de bloque. |
| 11.03 | Iniciar viaje y hora real | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.04 | Activar GPS web | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.05 | Registrar posiciones reales | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.06 | Actualizar operaciones | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.07 | Enlace de seguimiento de pasajeros | Enlace y alcance comprobados en QA. Falta compartir y revocar durante un viaje real. |
| 11.08 | Compartir por WhatsApp | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.09 | Seguimiento sin cuenta desde otra conexión | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.10 | Seguimiento privado durante periodos autorizados | Enlace y alcance comprobados en QA. Falta compartir y revocar durante un viaje real. |
| 11.11 | Múltiples vehículos simultáneos | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.12 | Pérdida de señal, permisos y conexión | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.13 | Gastos e incidencias | Con evidencia de bloque. |
| 11.14 | Finalizar y hora de llegada | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.15 | Kilometraje final | Ejecución o GPS cubiertos en software. Falta ensayo en ruta con dispositivos, odómetro y conexión reales. |
| 11.16 | Cerrar seguimiento público | Enlace y alcance comprobados en QA. Falta compartir y revocar durante un viaje real. |
| 11.17 | Historial de conductor y vehículo | Con evidencia de bloque. |

## 12 · Gestión de empresa

[Evidencia del bloque](COMPANY_EXECUTION.md) · [Prueba de referencia](../cloudflare-dev/tests/enterprise.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 12.01 | Centro de control de flota | Con evidencia de bloque. |
| 12.02 | Propietarios avanzados | Con evidencia de bloque. |
| 12.03 | Gestión de empleados | Con evidencia de bloque. |
| 12.04 | Jornadas laborales | Con evidencia de bloque. |
| 12.05 | Ausencias y vacaciones | Con evidencia de bloque. |
| 12.06 | Mantenimiento preventivo por kilometraje | Con evidencia de bloque. |
| 12.07 | Mantenimiento correctivo | Con evidencia de bloque. |
| 12.08 | Rendimiento vehicular | Con evidencia de bloque. |
| 12.09 | Combustible, peajes y gastos | Con evidencia de bloque. |
| 12.10 | Ingresos de reservas | Registros de reserva y pagos simulados. Conciliación comercial fuera del piloto. |
| 12.11 | Liquidaciones a propietarios y conductores | Gestión interna. Revisión laboral y contractual pendiente. |
| 12.12 | Cuentas por cobrar | Con evidencia de bloque. |
| 12.13 | Cuentas por pagar | Con evidencia de bloque. |
| 12.14 | Facturación | Preparación y registros internos. Emisión fiscal requiere SRI, firma y certificado. |
| 12.15 | Nómina | Gestión interna. Revisión laboral y contractual pendiente. |
| 12.16 | Estadísticas | Indicadores de transporte existentes. Cobertura turística y del GAD parcial. |
| 12.17 | Productividad y rentabilidad | Indicadores de transporte existentes. Cobertura turística y del GAD parcial. |
| 12.18 | Capas empresariales en calendario | Con evidencia de bloque. |

## 13 · Validación integral

[Evidencia del bloque](FINAL_ACCEPTANCE.md) · [Prueba de referencia](../cloudflare-dev/tests/pilot-circuit.test.mjs).

| ID | Requisito | Resultado de auditoría |
|---|---|---|
| 13.01 | Cuatro vehículos reales | Aceptación física pendiente. El software piloto usa datos de demostración. |
| 13.02 | Cuatro conductores independientes | Aceptación física pendiente. El software piloto usa datos de demostración. |
| 13.03 | Programación de 56 viajes | Aceptación física pendiente. El software piloto usa datos de demostración. |
| 13.04 | Reservas desde conexiones diferentes | Evidencia de software o sesiones sintéticas disponible. Aceptación física del piloto pendiente. |
| 13.05 | Reasignar con reservas | Con evidencia de bloque. |
| 13.06 | Modificar recurrentes | Con evidencia de bloque. |
| 13.07 | Embarques QR reales | Evidencia de software o sesiones sintéticas disponible. Aceptación física del piloto pendiente. |
| 13.08 | Viajes y GPS reales | Evidencia de software o sesiones sintéticas disponible. Aceptación física del piloto pendiente. |
| 13.09 | Kilometraje e historial | Evidencia de software o sesiones sintéticas disponible. Aceptación física del piloto pendiente. |
| 13.10 | Gestión empresarial integrada | Gestión de transporte existente y gestión turística por categoría. Cobertura transversal de negocio parcial. |
| 13.11 | Permisos y seguridad | Regresión defensiva de autorización y consistencia. MFA, revisión Senior y operación comercial pendientes. |
| 13.12 | Persistencia y sincronización | D1 y sesiones independientes verificadas. Entity remoto pendiente. |
| 13.13 | UX móvil | Interacción a 390 y 1280 px verificada en el incremento. Prueba física separada. |
| 13.14 | UX escritorio | Interacción a 390 y 1280 px verificada en el incremento. Prueba física separada. |
| 13.15 | Corregir regresiones | Regresión previa aprobada. Aceptación externa de producción y paridad del V2 siguen abiertas. |
| 13.16 | Pruebas finales | Regresión previa aprobada. Aceptación externa de producción y paridad del V2 siguen abiertas. |
| 13.17 | Desplegar piloto validado | Pages de desarrollo desplegado. El cierre físico/comercial conserva su aceptación pendiente. |

## Ampliación GROUND

| ID | Cobertura | Diferencia pendiente |
|---|---|---|
| GROUND-1 | Auditoría de tipos, límites e inventario. | Aceptación comercial independiente. |
| GROUND-2 | Vehículos ampliados, capacidad configurable, autorización y operador. | Expedientes de vehículos reales. |
| GROUND-3 | Disposición por salida, bloqueos y asignación de asientos. | Prueba física de unidad y distribución. |
| GROUND-4 | Rutas, paradas reutilizables y reservas por tramos. | Verificación de terminales, itinerarios y franjas reales. |
| GROUND-5 | Filtros, boleto, selección y precio por tramo. | Cobertura de tipos en cotización privada personalizada y aceptación comercial. |
| GROUND-6 | Ventanilla y web comparten stock con permisos. | Piloto de ventanilla junto a pasajeros. |
| GROUND-7 | GPS y QR vinculados a operación y permisos. | Pruebas físicas y conectividad. |
| GROUND-8 | Regresiones y despliegue de desarrollo. | Circuito físico con unidades y conductores propios. |

[GROUND](GROUND_TRANSPORT.md) · [Regresión de transporte terrestre](../cloudflare-dev/tests/ground-transport.test.mjs).
