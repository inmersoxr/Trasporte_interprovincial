# Instrucción vigente del propietario — 2026-11-25

La especificación consolidada de las nueve tareas está en [docs/NEXT_PHASE_SPEC.md](docs/NEXT_PHASE_SPEC.md). Leerla obligatoriamente. El propietario solo ha asignado el bloque 1 a Codex; finalizarlo antes de iniciar los siguientes bloques. No reiniciar ni duplicar el plan maestro: al finalizar el bloque actual, mapear las nueve tareas a los IDs existentes y completar diferencias. Para la siguiente fase prevalece dicha especificación sobre instrucciones históricas incompatibles, en particular conservar la interfaz anterior o prohibir datos ficticios: se exige demo funcional con datos nuevos aislados y rediseño de tres interfaces, sin tocar Pages. Las referencias gráficas definitivas están pendientes del propietario. No marcar tareas como implementadas por esta actualización documental.

---

# Registro anterior (histórico cuando contradiga la instrucción vigente)

# Prioridad vigente — plan completo después de la presentación

El usuario informó que el piloto ya fue presentado y ordenó retomar íntegramente PLAN.md (fases00–13 y ampliaciónGROUND), con UX/UI como criterio obligatorio. Los recortes históricos de presentación no son un criterio para cerrar el producto. Reutilizar lo implementado; recuperar claridad del demo sin modificar Pages ni copiar sus datos ficticios. No pedir aprobaciones ordinarias entre fases. No confundir recorridos automatizados ni funciones visibles con aceptación de todo el plan. Mantener pagos simulados, datos, permisos y arquitectura única. La siguiente tarea es Fase02: coherencia de navegación y flujos en todas las superficies; después continuar dependencias y tareas abiertas del plan.

# Prioridad inmediata R3 — fichas vinculadas y confirmación de compra

Crear/listar/editar vehículos y conductores en pestañas de recursos; conductor habitual por vehículo, selección y cambio por salida, histórico persistente. Fichas no requieren cuentas/invitaciones. Conservar Standard/Premium y navegación inferior. Pago simulado debe abrir directamente el boleto/QR confirmado por backend, sin depender de otra lectura del historial. El usuario pide publicar inmediatamente ambos cambios, sin otra auditoría general. Mantener plan maestro, datos, permisos, Pages y pagos reales desactivados.

# Prioridad vigente — funcionalidad completa accesible, interfaz nueva

La simplificación anterior NO autoriza ocultar módulos Standard/Premium. Mantener interfaz actual y navegación inferior; entrar en Operadores cambia al espacio de operadora con secciones Standard y Premium. Standard: viajes, creación, vehículos, reservas y empresa. Premium: en vivo, vehículos, empleados, gestión empresarial y empresa. Sin destino Avisos. Reubicar Vista de pasajero y Mi cuenta dentro de Empresa del menú inferior; no eliminarlos ni mantener accesos textuales arriba. El demo histórico es referencia de funciones y campos, no una pantalla que deba sustituir a la interfaz actual.

Las listas de vehículos y empleados se generan con registros propios persistentes. Un viaje puede vincular vehículo y persona responsable de la ficha laboral, sin hacer obligatoria una cuenta/invitación para esa persona. En vivo debe mostrar viajes activos de la empresa con persona, vehículo y GPS recibido, incluidos cuatro simultáneos; nunca posiciones de demo. El pasajero elige viaje/asiento, pago ficticio crédito/débito/transferencia, boleto completo/QR; operador escanea, embarca, inicia, transmite GPS y finaliza; compartir publicación y seguimiento por WhatsApp/menú nativo. Pagos siguen simulados; no pedir ni enviar datos bancarios reales. Preservar demo Pages, datos y plan maestro.

# Prioridad simplificada del propietario — 2026-11-24

La instrucción más reciente reemplaza los prerrequisitos de conductores/invitaciones para esta entrega. Circuito único: crear empresa → crear/publicar viaje con el formulario del demo (vehículo y plazas incluidos) → compra persistente desde otra sesión → QR → operador escanea/inicia/GPS/finaliza. Navegación inferior de app. No exigir alta de conductores, aceptar invitaciones, registrar previamente flota ni verificar contactos para publicar en el piloto. Mantener cuentas/permisos básicos existentes, pagos simulados y demo Pages intacto. Plan completo conservado para después; no borrar datos ni funciones históricas.

# Prioridad inmediata de presentación — 2026-11-24

Prioridad vigente: circuito de presentación mañana. Continuar tareas implementables sin esperar01.09; mantener pruebas físicas pendientes. Secuencia P0 preparar operadora/vehículo piloto -> P1 invitación vinculada a vehículo -> P2 publicar/agenda -> P3 reserva/QR/embarque/GPS entre sesiones -> P4 desplegar y comprobar. Plan171tareas preservado; no declarar fases amplias terminadas por este recorte.


# Plan maestro de RutasEC

Vigente desde 2026-11-24 por instrucción del propietario. Este plan integra, no elimina, docs/ROADMAP.md, docs/PREMIUM_ROADMAP.md, PROJECT_MEMORY.md, auditorías y snapshots históricos. PLAN define alcance/dependencias/aceptación; PROGRESS contiene estados y evidencias; TESTS contiene resultados.

Estados permitidos: PENDIENTE, AUDITADA, EN DESARROLLO, EN PRUEBAS, BLOQUEADA, VALIDADA. Solo cerrar fase cuando todas sus tareas obligatorias estén VALIDADA. Evidencia automatizada no valida vehículos/teléfonos reales.

## Regla de ejecución
Una tarea a la vez: objetivo/dependencias → auditoría/reutilización → diseño técnico y UX → implementar → probar/interactuar/inspeccionar capturas → corregir → registrar → commit → siguiente tarea. Bloqueos externos no se ocultan ni se sustituyen con fixtures.

## Trabajo en curso al adoptar este plan
G-OAUTH: preparación de Google publicada ded3bb70, activación real BLOQUEADA por credenciales/consentimiento. G-BRANDING: páginas públicas solicitadas antes de este plan, implementación local; cerrar esta entrega dentro de la comprobación00.05 y continuar Fase00→H1. Nuevas instrucciones permiten H1 sin verificación de contacto; eso no habilita autoridad de plataforma ni confirma propiedad de un correo/teléfono.

## Fase 00 — Auditoría

Aceptación de fase: Inventario y punto de recuperación comprobables.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 00.01 | Auditar repositorio y arquitectura | Ninguna; revisar continuidad existente | Auditar repositorio y arquitectura: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 00.02 | Inventariar módulos y funcionalidades | 00.01 | Inventariar módulos y funcionalidades: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 00.03 | Auditar base de datos, endpoints y persistencia | 00.02 | Auditar base de datos, endpoints y persistencia: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 00.04 | Clasificar funcionalidades operativas, parciales y pendientes | 00.03 | Clasificar funcionalidades operativas, parciales y pendientes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 00.05 | Comprobar despliegue actual | 00.04 | Comprobar despliegue actual: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 00.06 | Establecer punto de restauración | 00.05 | Establecer punto de restauración: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 01 — Acceso y creación de operadora

Aceptación de fase: H1: acceso y creación de operadora sin códigos, Premium de piloto y sesión persistente.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 01.01 | Registro por teléfono o correo y contraseña | Fase 00 validada | Registro por teléfono o correo y contraseña: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.02 | Teléfono con código internacional prioritario | 01.01 | Teléfono con código internacional prioritario: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.03 | Verificación temporalmente desactivada en piloto | 01.02 | Verificación temporalmente desactivada en piloto: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.04 | Seguridad de contraseñas y sesiones | 01.03 | Seguridad de contraseñas y sesiones: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.05 | Inicio y cierre de sesión | 01.04 | Inicio y cierre de sesión: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.06 | Creación de operadora | 01.05 | Creación de operadora: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.07 | Administrador principal de la organización | 01.06 | Administrador principal de la organización: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.08 | Premium completo por configuración de piloto | 01.07 | Premium completo por configuración de piloto: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 01.09 | Persistencia desde otro dispositivo | 01.08 + despliegue01.10 para la comprobación física | Persistencia desde otro dispositivo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 01.10 | Desplegar versión funcional H1 | 01.01–01.08 + prueba automatizada de sesiones01.09 | Desplegar versión funcional H1: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 02 — Sistema UX/UI

Aceptación de fase: Navegación limpia y coherente en móvil y escritorio.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 02.01 | Auditoría visual de interfaces | Fase 01 validada | Auditoría visual de interfaces: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 02.02 | Navegación principal y contextual | 02.01 | Navegación principal y contextual: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 02.03 | Jerarquía y componentes reutilizables | 02.02 | Jerarquía y componentes reutilizables: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 02.04 | Eliminar controles redundantes | 02.03 | Eliminar controles redundantes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 02.05 | Navegación móvil | 02.04 | Navegación móvil: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 02.06 | Administración de escritorio | 02.05 | Administración de escritorio: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 02.07 | Accesibilidad, legibilidad y adaptación | 02.06 | Accesibilidad, legibilidad y adaptación: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 03 — Identidad empresarial

Aceptación de fase: Identidad visible y persistente entre dispositivos.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 03.01 | Nombre y descripción | Fase 02 validada | Nombre y descripción: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 03.02 | Logotipo y banner | 03.01 | Logotipo y banner: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 03.03 | Fotografías | 03.02 | Fotografías: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 03.04 | Colores corporativos | 03.03 | Colores corporativos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 03.05 | Perfil público | 03.04 | Perfil público: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 03.06 | Persistencia y sincronización | 03.05 | Persistencia y sincronización: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 04 — Equipo, roles e invitaciones

Aceptación de fase: H2: participantes independientes e interfaces por responsabilidad.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 04.01 | Membresías empresariales | Fase 03 validada | Membresías empresariales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.02 | Administrador principal | 04.01 | Administrador principal: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.03 | Administrador de operaciones | 04.02 | Administrador de operaciones: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.04 | Conductor | 04.03 | Conductor: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.05 | Agente de ventas | 04.04 | Agente de ventas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.06 | Propietario de vehículos | 04.05 | Propietario de vehículos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.07 | Responsable de flota | 04.06 | Responsable de flota: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.08 | Contabilidad y finanzas | 04.07 | Contabilidad y finanzas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.09 | Múltiples roles por usuario | 04.08 | Múltiples roles por usuario: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.10 | Permisos y alcance de recursos | 04.09 | Permisos y alcance de recursos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.11 | Equipo y accesos | 04.10 | Equipo y accesos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.12 | Invitaciones individuales temporales revocables de un uso | 04.11 | Invitaciones individuales temporales revocables de un uso: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.13 | Compartir invitación por WhatsApp | 04.12 | Compartir invitación por WhatsApp: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.14 | Aceptar con cuentas nuevas y existentes | 04.13 | Aceptar con cuentas nuevas y existentes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.15 | Interfaz adaptada a roles | 04.14 | Interfaz adaptada a roles: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.16 | Vista previa de roles sin suplantación | 04.15 | Vista previa de roles sin suplantación: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.17 | Modificar y revocar accesos | 04.16 | Modificar y revocar accesos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 04.18 | Aislamiento de usuarios y organizaciones | 04.17 | Aislamiento de usuarios y organizaciones: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 05 — Flota y propietarios

Aceptación de fase: H3: cuatro vehículos reales con propietarios y conductores.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 05.01 | Registrar propietarios | Fase 04 validada | Registrar propietarios: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.02 | Registrar conductores antes o después de sus cuentas | 05.01 | Registrar conductores antes o después de sus cuentas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.03 | Ficha de vehículo | 05.02 | Ficha de vehículo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.04 | Placa, marca, modelo, año y tipo | 05.03 | Placa, marca, modelo, año y tipo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.05 | Fotografías | 05.04 | Fotografías: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.06 | Capacidad y distribución de asientos | 05.05 | Capacidad y distribución de asientos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.07 | Kilometraje, documentos y estado | 05.06 | Kilometraje, documentos y estado: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.08 | Vincular propietarios y vehículos | 05.07 | Vincular propietarios y vehículos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.09 | Propietario con múltiples vehículos | 05.08 | Propietario con múltiples vehículos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.10 | Propietario que también conduce | 05.09 | Propietario que también conduce: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.11 | Información relacionada en ficha | 05.10 | Información relacionada en ficha: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 05.12 | Validar cuatro vehículos reales | 05.11 | Validar cuatro vehículos reales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |

## Fase 06 — Asignaciones operativas

Aceptación de fase: Reasignación temporal sin duplicados ni pérdida de historial.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 06.01 | Conductor habitual | Fase 05 validada | Conductor habitual: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.02 | Asignaciones temporales | 06.01 | Asignaciones temporales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.03 | Asignación por viaje | 06.02 | Asignación por viaje: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.04 | Prioridad automática de asignaciones | 06.03 | Prioridad automática de asignaciones: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.05 | Asignaciones pendientes | 06.04 | Asignaciones pendientes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.06 | Conflictos de horarios | 06.05 | Conflictos de horarios: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.07 | Cambios por viaje, día, semana o periodo | 06.06 | Cambios por viaje, día, semana o periodo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.08 | Modificar conductor habitual | 06.07 | Modificar conductor habitual: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.09 | Reasignación desde vehículo o viaje | 06.08 | Reasignación desde vehículo o viaje: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 06.10 | Conservar reservas, boletos e historial | 06.09 | Conservar reservas, boletos e historial: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 07 — Creación individual de viajes

Aceptación de fase: H4: publicación sencilla usando información registrada.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 07.01 | Formulario Crear viaje | Fase 06 validada | Formulario Crear viaje: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.02 | Rutas reutilizables | 07.01 | Rutas reutilizables: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.03 | Origen, destino, fechas y horarios | 07.02 | Origen, destino, fechas y horarios: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.04 | Recuperar vehículo | 07.03 | Recuperar vehículo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.05 | Recuperar conductor asignado | 07.04 | Recuperar conductor asignado: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.06 | Tarifa y disponibilidad | 07.05 | Tarifa y disponibilidad: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.07 | Generar ida y retorno | 07.06 | Generar ida y retorno: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.08 | Registros independientes por trayecto | 07.07 | Registros independientes por trayecto: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.09 | Publicar viajes individuales | 07.08 | Publicar viajes individuales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 07.10 | Aparición en marketplace y perfil | 07.09 | Aparición en marketplace y perfil: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 08 — Programación recurrente

Aceptación de fase: H5: cuatro vehículos, ocho viajes diarios, 56 viajes en siete días.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 08.01 | Plantillas reutilizables | Fase 07 validada | Plantillas reutilizables: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.02 | Recurrencia diaria, semanal y mensual | 08.01 | Recurrencia diaria, semanal y mensual: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.03 | Días e intervalos | 08.02 | Días e intervalos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.04 | Uno o varios vehículos | 08.03 | Uno o varios vehículos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.05 | Horario individual por vehículo | 08.04 | Horario individual por vehículo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.06 | Ida y retorno | 08.05 | Ida y retorno: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.07 | Recuperar conductores | 08.06 | Recuperar conductores: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.08 | Vista previa de generación | 08.07 | Vista previa de generación: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.09 | Conflictos y asignaciones pendientes | 08.08 | Conflictos y asignaciones pendientes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.10 | Evitar duplicados | 08.09 | Evitar duplicados: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.11 | Viajes individuales desde plantilla | 08.10 | Viajes individuales desde plantilla: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.12 | Publicación masiva | 08.11 | Publicación masiva: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.13 | Duplicar programación | 08.12 | Duplicar programación: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.14 | Cambiar o cancelar instancia | 08.13 | Cambiar o cancelar instancia: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.15 | Cambiar futuras instancias sin alterar finalizadas | 08.14 | Cambiar futuras instancias sin alterar finalizadas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.16 | Conservar reservas al modificar | 08.15 | Conservar reservas al modificar: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 08.17 | Programación semanal real del piloto | 08.16 | Programación semanal real del piloto: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |

## Fase 09 — Calendario y agenda del conductor

Aceptación de fase: H6: agenda por conductor sincronizada con administración.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 09.01 | Calendario diario | Fase 08 validada | Calendario diario: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.02 | Vistas semanal y mensual | 09.01 | Vistas semanal y mensual: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.03 | Filtros contextuales | 09.02 | Filtros contextuales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.04 | Detalles desde calendario | 09.03 | Detalles desde calendario: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.05 | Crear y modificar desde calendario | 09.04 | Crear y modificar desde calendario: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.06 | Reasignar, duplicar y cancelar | 09.05 | Reasignar, duplicar y cancelar: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.07 | Ocupación y estado | 09.06 | Ocupación y estado: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.08 | Mi jornada | 09.07 | Mi jornada: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.09 | Vista Hoy | 09.08 | Vista Hoy: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.10 | Mi semana | 09.09 | Mi semana: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.11 | Próximo viaje y acción | 09.10 | Próximo viaje y acción: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 09.12 | Sincronizar cambios administrativos | 09.11 | Sincronizar cambios administrativos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |

## Fase 10 — Reservas y embarques

Aceptación de fase: H7: reservas y QR reales entre teléfonos y conexiones.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 10.01 | Auditar y reutilizar reservas | Fase 09 validada | Auditar y reutilizar reservas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.02 | Disponibilidad por viaje | 10.01 | Disponibilidad por viaje: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.03 | Selección de asientos | 10.02 | Selección de asientos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.04 | Pagos simulados | 10.03 | Pagos simulados: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.05 | Prevenir doble reserva atómicamente | 10.04 | Prevenir doble reserva atómicamente: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.06 | Boletos QR individuales | 10.05 | Boletos QR individuales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.07 | Manifiesto | 10.06 | Manifiesto: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.08 | Escaneo QR | 10.07 | Escaneo QR: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 10.09 | Rechazar boleto de otro viaje | 10.08 | Rechazar boleto de otro viaje: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.10 | Impedir doble embarque | 10.09 | Impedir doble embarque: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 10.11 | Sincronizar pendientes y embarcados | 10.10 | Sincronizar pendientes y embarcados: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 11 — Ejecución de viajes y GPS

Aceptación de fase: H8: vehículos reales, ubicación y seguimiento entre dispositivos.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 11.01 | Kilometraje inicial | Fase 10 validada | Kilometraje inicial: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.02 | Confirmar vehículo y preparación | 11.01 | Confirmar vehículo y preparación: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.03 | Iniciar viaje y hora real | 11.02 | Iniciar viaje y hora real: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 11.04 | Activar GPS web | 11.03 | Activar GPS web: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.05 | Registrar posiciones reales | 11.04 | Registrar posiciones reales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 11.06 | Actualizar operaciones | 11.05 | Actualizar operaciones: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.07 | Enlace de seguimiento de pasajeros | 11.06 | Enlace de seguimiento de pasajeros: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.08 | Compartir por WhatsApp | 11.07 | Compartir por WhatsApp: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.09 | Seguimiento sin cuenta desde otra conexión | 11.08 | Seguimiento sin cuenta desde otra conexión: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 11.10 | Seguimiento privado durante periodos autorizados | 11.09 | Seguimiento privado durante periodos autorizados: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.11 | Múltiples vehículos simultáneos | 11.10 | Múltiples vehículos simultáneos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 11.12 | Pérdida de señal, permisos y conexión | 11.11 | Pérdida de señal, permisos y conexión: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.13 | Gastos e incidencias | 11.12 | Gastos e incidencias: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.14 | Finalizar y hora de llegada | 11.13 | Finalizar y hora de llegada: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.15 | Kilometraje final | 11.14 | Kilometraje final: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.16 | Cerrar seguimiento público | 11.15 | Cerrar seguimiento público: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 11.17 | Historial de conductor y vehículo | 11.16 | Historial de conductor y vehículo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 12 — Gestión empresarial

Aceptación de fase: H9: registros operativos alimentan gestión sin duplicación.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 12.01 | Centro de control de flota | Fase 11 validada | Centro de control de flota: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.02 | Propietarios avanzados | 12.01 | Propietarios avanzados: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.03 | Gestión de empleados | 12.02 | Gestión de empleados: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.04 | Jornadas laborales | 12.03 | Jornadas laborales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.05 | Ausencias y vacaciones | 12.04 | Ausencias y vacaciones: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.06 | Mantenimiento preventivo por kilometraje | 12.05 | Mantenimiento preventivo por kilometraje: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.07 | Mantenimiento correctivo | 12.06 | Mantenimiento correctivo: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.08 | Rendimiento vehicular | 12.07 | Rendimiento vehicular: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.09 | Combustible, peajes y gastos | 12.08 | Combustible, peajes y gastos: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.10 | Ingresos de reservas | 12.09 | Ingresos de reservas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.11 | Liquidaciones a propietarios y conductores | 12.10 | Liquidaciones a propietarios y conductores: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.12 | Cuentas por cobrar | 12.11 | Cuentas por cobrar: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.13 | Cuentas por pagar | 12.12 | Cuentas por pagar: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.14 | Facturación | 12.13 | Facturación: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.15 | Nómina | 12.14 | Nómina: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.16 | Estadísticas | 12.15 | Estadísticas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.17 | Productividad y rentabilidad | 12.16 | Productividad y rentabilidad: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 12.18 | Capas empresariales en calendario | 12.17 | Capas empresariales en calendario: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Fase 13 — Validación integral

Aceptación de fase: H10: piloto integral comprobado y desplegado.

| ID | Tarea | Dependencias | Criterio de aceptación específico |
|---|---|---|---|
| 13.01 | Cuatro vehículos reales | Fase 12 validada | Cuatro vehículos reales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 13.02 | Cuatro conductores independientes | 13.01 | Cuatro conductores independientes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.03 | Programación de 56 viajes | 13.02 | Programación de 56 viajes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.04 | Reservas desde conexiones diferentes | 13.03 | Reservas desde conexiones diferentes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.05 | Reasignar con reservas | 13.04 | Reasignar con reservas: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.06 | Modificar recurrentes | 13.05 | Modificar recurrentes: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.07 | Embarques QR reales | 13.06 | Embarques QR reales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 13.08 | Viajes y GPS reales | 13.07 | Viajes y GPS reales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. La parte física permanece pendiente hasta prueba humana/documentada. |
| 13.09 | Kilometraje e historial | 13.08 | Kilometraje e historial: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.10 | Gestión empresarial integrada | 13.09 | Gestión empresarial integrada: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.11 | Permisos y seguridad | 13.10 | Permisos y seguridad: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.12 | Persistencia y sincronización | 13.11 | Persistencia y sincronización: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.13 | UX móvil | 13.12 | UX móvil: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.14 | UX escritorio | 13.13 | UX escritorio: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.15 | Corregir regresiones | 13.14 | Corregir regresiones: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.16 | Pruebas finales | 13.15 | Pruebas finales: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |
| 13.17 | Desplegar piloto validado | 13.16 | Desplegar piloto validado: recorrido completo con permisos, persistencia y evidencia verificable; conservar lo existente. |

## Programación de referencia de H5
| Vehículo | Conductor | Ida Cuenca–Guayaquil | Retorno Guayaquil–Cuenca |
|---|---|---|---|
| Unidad01 | A | 08:00–12:00 | 13:00–17:00 |
| Unidad02 | B | 09:00–13:00 | 14:00–18:00 |
| Unidad03 | C | 10:00–14:00 | 15:00–19:00 |
| Unidad04 | D | 11:00–15:00 | 16:00–20:00 |

Las letras y unidades son una plantilla, no vehículos/conductores registrados. H5 exige recursos reales y56 registros independientes, no filas ficticias.

## Límites vigentes
Pagos simulados; Android/OTA/GPS nativo en segundo plano pospuestos. Premium completo para la operadora del piloto mediante configuración autorizada; segmentación comercial definitiva pospuesta. Mantener multiempresa y permisos de backend. No modificar demo GitHub Pages ni crear infraestructuras duplicadas.

## Dependencia operativa H1
La prueba física01.09 requiere una URL desplegada01.10. Se comprueban antes dos contextos independientes y recarga en automatización; se entrega la versión y se conserva01.09 pendiente de teléfonos reales. Esto evita una dependencia circular sin declarar la aceptación física realizada. Fase01 no se cierra hasta esa validación.

## Circuito prioritario elegido por el propietario (sin sustituir171tareas)

| ID | Dependencias | Aceptación |
|---|---|---|
| P0 | 00/H1 existentes | Persona crea empresa y registra vehículo con placa/capacidad, sin datos precargados ni aprobación documental ficticia. |
| P1 | P0 | Invitar conductor a vehículo, aceptar con cuenta independiente, roles limitados y revocación comprobados. |
| P2 | P1 | Administrador elige horario/destino/vehículo y viaje único o recurrencia diaria/semanal/mensual; vista previa no escribe, publicación explícita y agenda persistente. |
| P3 | P2 | Compra simulada sin doble asiento, QR/embarque único, GPS real del dispositivo, mapa administrativo conjunto, pasajero y enlace público; automatización y validación física se registran separadas. |
| P4 | P0–P3 software | Actions verde, D1/Workers existentes, assets remotos comprobados y guía; no bloquea entrega por validación física pendiente. |

## Ampliación a todo el transporte terrestre — GROUND (2026-11-24)

Alcance autorizado: misma aplicación/Workers/D1/R2/rama, automóviles/SUV/vans/busetas/minibuses/buses de uno o dos pisos. Tipo de vehículo, autorización pública/privada/comercial y modalidad son independientes. Pagos simulados; Premium Inteligente y Android pospuestos; Pages protegido.

| ID | Fase | Dependencias | Aceptación |
|---|---|---|---|
| GROUND-1 | Auditoría tipos/capacidad/inventario | R3 publicado | Inventario de límites y compatibilidad, sin duplicar entidades |
| GROUND-2 | Registro de vehículos/empresas | GROUND-1 | Tipos ampliados, máximo configurable100, autorización empresarial/vehicular persistente |
| GROUND-3 | Distribución de asientos | GROUND-2 | Numeración, filas/columnas/pasillo, uno/dos pisos, bloqueos; reutilizar por salida |
| GROUND-4 | Rutas/terminales/programación/tramos | GROUND-3 | Paradas y frecuencias reutilizables, inventario atómico con tramos no superpuestos |
| GROUND-5 | Marketplace/compra | GROUND-4 | Filtros y comparación, asientos y precio por tramo, boleto/QR persistentes |
| GROUND-6 | Ventanilla | GROUND-5 | Mismo inventario/validaciones, permisos y canal de venta persistente |
| GROUND-7 | Premium/GPS/QR | GROUND-6 | Capacidades nuevas integradas sin módulos separados ni GPS ficticio |
| GROUND-8 | Validación/despliegue | GROUND-7 | Circuito4/12/20/50/70, regresión, migraciones no destructivas y deploy efectivo |

El plan maestro171tareas continúa íntegro; estas fases amplían entidades existentes. Pruebas físicas no se sustituyen con emulación.

GROUND2–7 software VALIDADA en6546da5c/Actions45437345514; GROUND8-DEPLOY VALIDADA, GROUND8-FISICO PENDIENTE. Mantener Fase8 global EN PRUEBAS hasta pruebas físicas. Ver PROGRESS y evidencia; sin reiniciar171tareas históricas.

UX-01/UX-02 publicados986224b/Actions45505867765; Fase02 continúa EN DESARROLLO con02.02C pasajero/sesión/retorno y02.07 transversal. Mantener dependencias y171tareas; no cerrar plan por estos hitos.


UX-03 publicada a87c850/Actions45507871842. UX-04/05 completan interacción y navegación de roles actuales y boleto; en pruebas de publicación. Fase02 global permanece EN DESARROLLO; no validar roles granulares ni el plan completo por estos cambios.

UX-01–05 publicados y validados en su alcance, fuente d980e47/Actions45511383734. Continuidad y límites en PROGRESS/TESTS; plan completo sigue abierto.

04.01 retomada2026-11-25: base aditiva0038 y contrato de permisos, aún sin activar roles nuevos. Continuar integración backend/SQL y UI de Equipo; no cerrar fase04 por esta base.

04.01–04.18 EN PRUEBAS de publicación: miembros, funciones, alcance, invitaciones/WhatsApp, aceptación, vistas por función, vista previa y revocación. No cerrar fase por compilación; esperar CI/despliegue y conservar aceptación física pendiente. Próximo gap03 tema piloto/conductor, después fases05–13.


## Orden reconciliado con NEXT_PHASE_SPEC — 2026-11-25

Finalizar y verificar el despliegue del módulo de equipo en curso; después priorizar exclusivamente el bloque1 asignado: demo nacional funcional aislado. Correspondencia y auditoría inicial en docs/NEXT_PHASE_MAPPING.md. Conserva IDs y requisitos del plan maestro; esta nota sustituye la continuidad anterior que proponía avanzar directamente a otros bloques. No declara finalizado el bloque1 ni sus dependencias. Referencias gráficas definitivas pendientes.


## UX de transporte — orden directa2026-12-01

Recibidas referencias gráficas en docs/UI_REFERENCES_2026-12-01.md. Ya no están pendientes para operadora desktop/móvil, pasajero móvil y Crear viaje. Prioridad02.02–02.07: navegación por cinco familias, Inicio como resumen operativo real y estructura de app ajustada al viewport; después completar transporte integral, sin reducirlo al piloto. Conservar V1 y V2; turismo/hospedajes/experiencias posteriores. La implementación no debe fingir los números ni GPS de las referencias.


Crear viaje/programación2026-12-01: incremento0041 en pruebas de publicación. Alcance, dependencias y límites en docs/TRIP_PLANNING.md. No cierra retorno/múltiples recursos/calendario ni aceptación física; continuar transporte sin volver a limpieza de etiquetas.

03.04/03.06: propagación de identidad existente a operadora/conductor en verificación. Reutiliza backend/R2 y añade adaptador visual, sin nueva DB, app ni despliegue por empresa. Estado y evidencia en snapshot2026-12-01-08.

05.01/05.08–05.11: ficha de propietario y vínculos con unidades en0042, EN PRUEBAS. Reutiliza conductores y roles existentes. No cierra05.12real ni altas/documentación física. Alcance en docs/VEHICLE_OWNERS.md.

05.03–05.07: ficha integral reutiliza kilómetros/documentos/estado existentes, EN PRUEBAS de publicación. Ver docs/VEHICLE_RECORDS.md y snapshot2026-12-02-01. Siguiente diferencia06: asignaciones temporales y prioridad por periodo/viaje; no recrear habitual/override comprobados.

## Dependencia06 — Reasignación individual
06.03 VALIDADA (software) y06.06/06.09/06.10 EN PRUEBAS globales: base de salida publicada validada: cambiar horario/vehículo/conductor, conservar inventario/QR/historial y permisos, rechazar conflictos atómicamente. Aceptación: pruebasAPI/concurrencia y UX móvil/escritorio, CI y deploy0043. No equivale a completar06.02/06.04/06.07(periodos), que continúan pendientes. Referencia docs/DRIVER_REASSIGNMENT.md.

Cierre de dependencia0043: d973af6/Actions46950868266 verify+deploy SUCCESS;90backend+11navegadores. Continuar06.02 por docs/DRIVER_PERIODS_PLAN.md. La fase06 permanece abierta.

##06.02/06.04/06.07 — periodos, EN PRUEBAS
Implementación local0044: contexto de vehículo, fechas inclusivas y prioridad; revisión de futuras salidas automáticas, permisos y guardado atómico, renovación por fecha, historial y preservación deQR/inventario. Pruebas2/2yworkspacePASS; suite completa/CI/deploy pendientes. Ver docs/DRIVER_PERIODS.md. No cierra la fase06 ni extiende todavía perfiles de conductor a servicios privados sin departure.

Cierre006periodos:06.02/06.04/06.07 VALIDADA(software de salidas compartidas/series). Fuentee561e7b, Actions46961760192 verify+deploy SUCCESS,92backend+11navegadores; salud0044 y archivos exactos. Continuar06.05/06.08; fase06 abierta. La relación de perfiles de conductor con servicios privados sin departure no se declara completada por esta entrega.

09.03-PAG — PENDIENTE: reemplazar truncamiento silencioso300de la lista de operadora por paginación/filtro de servidor; validar búsquedas y pendientes sobre el conjunto completo con >300salidas. Dependencia de aceptación de escala de cooperativas; el filtro06.05 actual solo representa lista cargada. No declarar esta tarea completada por la mejora de etiquetas/filtro local.

06.08 — EN PRUEBAS de publicación: campo/API existentes validados con boleto persistente, cuentas independientes, cambio idempotente, snapshots anteriores y prioridad temporal. APIPASS12.47s yGUI conjunta86.17s; sin migración. Ver docs/HABITUAL_DRIVER.md. Publicar junto con06.05 conservando commits separados; validación de escala09.03-PAG y servicios privados sin departure permanecen pendientes.

Cierre06.05/06.08 software: cda82c5/7150342, Actions46967753420 verify+deploy SUCCESS,93backend+11navegadores, salud/assets exactos. Continuar07.07/07.08 por docs/ROUND_TRIPS_PLAN.md. Permanecen pendientes09.03-PAG, perfiles de servicios privados sin departure y aceptación física; no cerrar fase global por validar una superficie.

07.07/07.08: ejecución individual documentada en docs/ROUND_TRIPS.md, EN PRUEBAS local;08.06 sigue pendiente. Conservar criterios globales y pruebas físicas.

Cierre comprobado: ad70600 / Actions47021697508 verify+deploy SUCCESS;98backend+11navegadores. Salud pública0045_return_pairs/workspace-roundtrip-publish-v1/D1/R2true/pagosdisabled; seis assets exactos y Pages intacto. Verifyjob143964731568; deployjob143967751979. No se ejecutó restauración. Siguiente diferencia07.02 sin declarar fase global completa.

07.02: integración del creador con rutas persistentes existentes; criterio/dependencia original conservados. Ejecución/evidencia única docs/REUSABLE_ROUTES.md.

Cierre07.02: Fuente4c1bc5f; Actions47025470821 verify+deploy SUCCESS,100backend+11navegadores; health0045_return_pairs/workspace-reusable-routes-v1/D1/R2true/pagosdisabled; cuatro assets públicos exactos y Pages intacto. Evidencia detallada en docs/REUSABLE_ROUTES.md; siguiente08.01 en CURRENT_STATE.md. Sin cierre global de fases ni aceptación física inventada.

08.01: ejecutar solo diferencia de recuperación/UX sobre programación existente; contexto/evidencia docs/SCHEDULE_TEMPLATES.md. Resto de IDs/dependencias intactos.

Cierre08.01: Fuente03b2c56 / Actions47034581288 verify+deploy SUCCESS;102backend+11navegadores, health0045_return_pairs/workspace-schedule-templates-v1/D1/R2true/pagosdisabled; tres assets exactos y Pages intacto. Evidencia única docs/SCHEDULE_TEMPLATES.md. Continúa08.03; no cerrar fase08 ni aceptación física por este incremento.

08.03: implementación/revisión de intervalos sobre programación existente; evidencia docs/RECURRENCE_INTERVALS.md. No cerrar fase08 ni alterar los demás IDs/dependencias.

Cierre08.03: Fuente7750886 / Actions47150480945 verify+deploy SUCCESS;110backend+11navegadores; health0046_recurrence_intervals/workspace-recurrence-intervals-v1/D1/R2true/pagosdisabled; seis assets exactos y Pages intacto. Evidencia única docs/RECURRENCE_INTERVALS.md; continúa08.04/08.05 según CURRENT_STATE.md. No cierre global de fase08 ni aceptación física inventada.

08.04/08.05 EN PRUEBAS: selección múltiple y horario por unidad, API atómica/0047aditiva, evidencia única docs/PROGRAM_GROUPS.md.3pruebas nuevas y workspace ampliado pasan; regresión completa/CI/publicación pendientes.171tareas/GROUND intactos.

Cierre08.04/08.05 VALIDADA(software): Fuente dd355befe782a97ec759309eac8c539f726b55a8 / Actions47159133881 verify+deploySUCCESS;113backend+11navegadores. Health0047_program_groups/workspace-program-groups-v1/D1/R2true/paymentsdisabled; cinco assets exactos y Pages intacto. Evidencia única docs/PROGRAM_GROUPS.md. Continúa08.06; no cierre de fase08 ni certificación física.

08.06 EN DESARROLLO: regreso recurrente derivado de cada ida, pares0045/grupos0047 reutilizados,0048compatible y renovación conjunta. Evidencia única docs/RECURRING_RETURNS.md; pruebas dirigidas pasan, UI/regresión completa/CI/despliegue pendientes. No cierre de fase ni certificación física.

Cierre08.06 VALIDADA(software): Fuente0a398034210820cc1508bbb34e81cccf6edfa6b8 / Actions47166330185 verify+deploySUCCESS;119backend+11navegadores. Health0048_recurring_returns/workspace-recurring-returns-v1/D1/R2true/paymentsdisabled; seis assets exactos y Pages intacto. Evidencia única docs/RECURRING_RETURNS.md. Continúa08.07, sin cierre global ni certificación física.

08.07 EN PRUEBAS: recuperación por fecha ya implementada y reutilizada; nueva prueba nocturna/renovación/agendas aisladas y regresiones5/5PASS41.826s. Evidencia única docs/SCHEDULE_DRIVER_RECOVERY.md. Sin cambio de producto/esquema/UI; suite completa/CI pendientes.

Cierre08.07 VALIDADA(software): Fuente c58bead3443bbdfd100f3cd991e6c0f31a3d48c0 / Actions47168982679 verify+deploySUCCESS;120backend+11navegadores. Local120/120PASS589.312s; CI120/120PASS172.866s. Health0048/workspace-recurring-returns-v1/D1/R2true/paymentsdisabled; seis assets exactos y Pages intacto. Evidencia única docs/SCHEDULE_DRIVER_RECOVERY.md. Continúa08.08, sin cerrar fase08 ni aceptación física.

08.08 EN PRUEBAS: revisión completa de fechas/llegada/conductor mediante detalle nativo desplegable y compartido; confirmación fija.9dirigidasPASS45.227s, UI ampliada en ejecución. Evidencia única docs/GENERATION_PREVIEW.md; no migraciones ni nuevas APIs.

Cierre08.08 VALIDADA(software): Fuente c4908a54989236d93fe88420d0a18999d6f9c3f1 / Actions47173746427 verify+deploySUCCESS;121backend+11navegadores. Local121/121PASS658.338s; CI121/121PASS163.733s. Health0048/workspace-generation-preview-v1/D1/R2true/paymentsdisabled; siete assets exactos y Pages intacto. Evidencia única docs/GENERATION_PREVIEW.md. Continúa08.09, sin cierre global de fase ni certificación física.

08.09 EN PRUEBAS: contexto de unidad/conductor/fecha para cruces, pendientes informados sin bloquear publicación y errores del creador conservando campos.10dirigidasPASS88.708s; UI primera106.492s; ajuste visual de error duplicado en comprobación final. Evidencia única docs/SCHEDULING_DIAGNOSTICS.md; sin migración/API nueva.

Cierre08.09 VALIDADA(software): Fuente faecc73eaf4ab982fc9be8869f7c9e7486d6985f / Actions47219873356 verify+deploySUCCESS;122backend+11navegadores. Local122/122PASS664.677s; CI122/122PASS169.706s. Health0048/workspace-scheduling-diagnostics-v1/D1/R2true/paymentsdisabled; siete assets exactos y Pages intacto. Evidencia única docs/SCHEDULING_DIAGNOSTICS.md. Continúa08.10, sin cerrar fase08 ni aceptación física.

08.10 VALIDADA(software): idempotencia/PK de comandos, índice único de ocurrencias, slots y renovación conjunta existentes comprobados con122backend+11navegadores de Actions47219873356 (faecc73), ya publicados. No cambio de producto ni pruebas repetidas sin causa; evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md.

08.11 VALIDADA(software): plantilla/grupo genera departures y slots ordinarios por fecha; catálogo, inventario, cancelación y QR independientes comprobados con la entrega faecc73/Actions47219873356 (122+11PASS). Sin cambios de producto ni repetición de pruebas; evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md#0811.

08.12 EN PRUEBAS: publicación masiva existente reutilizada; prueba de rollback ajustada para fallar después de todas las operaciones de dominio, con comprobación del error D1 exacto y ocho contadores.7dirigidasPASS47.762s +3casos finalesPASS24.938s. Sin cambio de producto/UI/esquema; evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md (sección08.12).

08.12 VALIDADA(software): fuente2072257c5c49c5ab622dca373ab58d678e51fbc3 / Actions47223606703 verify+deploySUCCESS;122backend+11navegadores. Local122/122PASS624.827s; CI122/122PASS130.187s.0048/workspace-scheduling-diagnostics-v1/D1/R2true/paymentsdisabled/siete assets exactos/Pages intacto. Evidencia única docs/SCHEDULE_GENERATION_INTEGRITY.md, sección08.12.


08.13 VALIDADA(software): fuente4b020d64ad1431c20cb50d25a18ebc2999fa7353 / Actions47229976715 verify144694180187 y deploy144698392294 SUCCESS;124backend+11navegadores. Local124/124PASS761.308s; CI124/124PASS182.550s.0048/workspace-group-templates-v1/D1/R2true/paymentsdisabled/ocho assets exactos/Pages intacto. Evidencia única docs/GROUP_SCHEDULE_TEMPLATES.md.


08.14 EN PRUEBAS: edición individual existente reutilizada; cancelación accesible en menú contextual, confirmación clara, error/reintento y control de revisión. Guardas transaccionales trips.write para cancelación y recurring_stop.2dirigidasPASS34.724s;11navegadoresPASS y workspace final117.603s. Sin migración. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md; backend completo/CI/deploy pendientes.


08.14 VALIDADA(software): fuentede7b5a57f1aa0178dbe79c100dcdc31956cd001f / Actions47234124481 verify144708597374 y deploy144712228085 SUCCESS;126backend+11navegadores. Local126/126PASS748.195s; CI126/126PASS131.964s; workspace final117.603s.0048/workspace-instance-changes-v1/D1/R2true/paymentsdisabled/nueve assets exactos/Pages intacto. Evidencia única docs/RECURRING_INSTANCE_CHANGES.md.


08.15 EN PRUEBAS: edición de futuras salidas publicadas por periodo/horario/unidad, revisión sin escrituras y guardado individual existente con resultados/retry idempotente. Plantilla y finalizadas intactas.2API PASS14.209s;11navegadores localesPASS, workspace final126.473s con respuesta perdida tras commit y reapertura del nuevo horario. Sin esquema/infra nuevos. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md; suite backend completa y CI/deploy pendientes.


08.15 VALIDADA(software): fuente4c902780ca85207dd5f55bbb43c852e937b8b4c6 / Actions47238818385 push verify144724731128 y deploy144727479161 SUCCESS;128backend+11navegadores. Local128/128PASS739.405s; CI128/128PASS132.858s; workspace126.473s.0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md.


08.16 EN PRUEBAS: producto existente reutilizado sin cambios. Nueva prueba de sustitución con asiento vendido PASS9.660s: incompatibles rechazan API/D1 sin pérdidas; compatible conserva IDs/claims/QR/tarifa y evita duplicados/reventa. Full129 y CI pendientes. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md, sección08.16.


08.16 VALIDADA(software): fuente de pruebasb645b10cd5300eafbc8629252153fb1b36e88201 / Actions47261863508 verify144802988327 y deploy144805555115 SUCCESS;129backend+11navegadores. Local129/129PASS661.766s; CI129/129PASS146.850s. Producto/UI/esquema idénticos a15;0048/workspace-future-changes-v1/D1/R2true/paymentsdisabled/diez assets exactos/Pages intacto. Evidencia única docs/FUTURE_SCHEDULE_CHANGES.md, sección08.16.


08.17 BLOQUEADA(datos/elección reales): generador4unidades/56salidas ya comprobado y desplegado; falta identificar operadora, cuatro vehículos/conductores y semana elegida. No se afirma ausencia de registros; no se publicaron viajes presembrados. PLAN321 exige recursos reales;09.01dependeFase08validada. Solicitud de datos pendiente por async. Evidencia única docs/REAL_PILOT_WEEK.md; sin código/migración/despliegue nuevo.


## Ejecución vigente por bloques — 2026-12-04

Por autorización directa del propietario: docs/EXECUTION_BATCHES.md agrupa las76tareas restantes sin eliminar las171ni GROUND. Las dependencias de fase son técnicas para el software;08.17y aceptación física/externa pendientes no bloquean desarrollar/probar/publicar B1–B5. Conservar aceptación integral pendiente y criterios originales. No repetir ciclos completos por casilla.


## Secuencia vigente de las próximas etapas — 2026-12-06

1. Cierre funcional y siete territorios: VALIDADO en desarrollo, c7890d2. Conservar evidencia y dependencias externas pendientes.
2. **Siguiente etapa: Premium y Super Premium.** [Directriz de ejecución](docs/NEXT_STAGE_PREMIUM_INTELIGENTE_PILOTO_CUENCA.md). Perfeccionar prestaciones y enriquecer el modelo del mundo empresarial. Premium incluye informes y alertas. Super Premium añade la vinculación de un agente de IA por empresa, con herramientas de Núcleo, permisos revocables y confirmación de acciones. Reutilizar integración y pruebas ya validadas. No repetir auditorías generales ni reconstruir módulos. Pruebas dirigidas a cambios y CI exigido.
3. **Fase posterior independiente: UX/UI.** [Observaciones del propietario](docs/NEXT_STAGE_INTERFAZ.md). No ejecutar junto con Premium/Super Premium ni sin instrucción del propietario.
4. **Hito posterior: piloto real en Cuenca.** [Plan del piloto](docs/PILOTO_EMPRESARIAL_CUENCA.md). No confundir pruebas de software con aceptación física y comercial.

Esta secuencia sustituye la planificación anterior que mezclaba las fases. No acredita implementación ni modifica código o despliegues.
