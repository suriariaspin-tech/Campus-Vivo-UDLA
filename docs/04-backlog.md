# 04. Backlog (Taller ágil, semana 11)

**Objetivo del producto:** permitir que estudiantes localicen espacios, consulten su disponibilidad y elijan alternativas dentro del campus.

- **Product Owner:** Suri Arias.
- **Scrum Master:** Joel Cruz (sprints 1 y 2); Juan Pablo Vázquez (sprints 3 y 4).
- **Equipo de desarrollo:** Suri Arias, Joel Cruz y Juan Pablo Vázquez.

## Historias de usuario

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| HU01 | Como estudiante, quiero consultar un mapa y directorio de espacios del campus para localizar rápidamente dónde puedo ir. | Dado que ingreso al enlace público y abro Inicio, cuando consulto el mapa, entonces veo los espacios disponibles y puedo seleccionar una ubicación para consultar su información. | Alcance de CampusVivo; mapa interactivo seleccionado por 15/18 en los datos de referencia. | Debe | M | 1 | Pendiente |
| HU02 | Como estudiante, quiero consultar la ocupación, los puestos libres y las zonas de la biblioteca para elegir dónde estudiar. | Dado que existe información de biblioteca, cuando abro su detalle, entonces veo ocupación, puestos disponibles, nivel de ruido y zona o piso correspondiente. | Datos de referencia: 17/18 completaron la tarea; E2 pidió ubicar puestos por zona/piso y conocer el ruido. | Debe | M | 1 | Pendiente |
| HU03 | Como estudiante, quiero conocer la ocupación y el tiempo estimado de espera de la cafetería para decidir si voy o busco otra opción. | Dado que hay datos de cafetería, cuando consulto su detalle, entonces veo porcentaje de ocupación y espera estimada expresada en minutos. | Datos de referencia: 15/18 completaron la tarea y 14/18 eligieron ver la espera; E1 pidió aclarar que es estimada. | Debe | M | 1 | Pendiente |
| HU04 | Como estudiante, quiero ver cuándo se actualizó la ocupación de un espacio para valorar si la información es reciente. | Dado que un espacio muestra datos de ocupación, cuando consulto su detalle, entonces veo fecha/hora de actualización; si no existe, aparece “Actualización no disponible”. | 8/18 señalaron la actualización como principal mejora; E1 pidió mostrar la última actualización. | Debe | S | 1 | Pendiente |
| HU05 | Como estudiante, quiero consultar la disponibilidad, ubicación, horarios y recursos de un laboratorio para saber si me sirve para mi actividad. | Dado que selecciono un laboratorio, cuando abro su ficha, entonces veo estado de disponibilidad, ubicación, horario, equipos/programas y condiciones de acceso. | Datos de referencia: 16/18 completaron la tarea; E3 pidió horarios, equipos, ubicación y condiciones de ingreso. | Debería | M | 2 | Pendiente |
| HU06 | Como estudiante, quiero buscar espacios según mi actividad y ver alternativas menos concurridas para elegir un lugar adecuado. | Dado que elijo una necesidad (estudiar, comer o trabajar), cuando ejecuto la búsqueda, entonces veo espacios coincidentes con ubicación y ocupación; si no hay coincidencias, puedo quitar filtros o ver otras opciones. | 12/18 seleccionaron recomendaciones de espacios menos concurridos; E1 y E2 identificaron la necesidad de alternativas y zonas adecuadas. | Debería | M | 2 | Pendiente |
| HU07 | Como estudiante, quiero localizar las escaleras de madera de los pisos 1, 3 y 5 para encontrar esos puntos del campus. | Dado que abro el directorio de escaleras, cuando selecciono el piso 1, 3 o 5, entonces se abre una ficha que identifica el piso y su ubicación. | Requisito funcional descrito en el backlog original. | Debería | S | 2 | Pendiente |
| HU08 | Como estudiante, quiero registrar si un espacio está tranquilo, normal o saturado para dejar constancia de las condiciones que observé. | Dado que estoy en Reportar, cuando selecciono un espacio, indico su nivel de ocupación y envío el reporte, entonces el sistema muestra una confirmación y conserva el registro para consultarlo en el mismo navegador. | Alcance del prototipo: reportar ambiente con estados Tranquilo, Normal y Saturado. | Debería | M | 3 | Pendiente |
| HU09 | Como estudiante, quiero guardar y quitar espacios de mis favoritos para acceder rápidamente a los lugares que uso con frecuencia. | Dado que veo un espacio, cuando selecciono agregar a favoritos, entonces aparece en Favoritos y permanece guardado después de cerrar y volver a abrir la aplicación en el mismo navegador. | Alcance de Perfil: lugares guardados y acceso recurrente. | Podría | S | 3 | Pendiente |
| HU10 | Como estudiante, quiero consultar notificaciones sobre cambios o avisos de los espacios para decidir si debo modificar mi plan. | Dado que existen avisos registrados, cuando abro Notificaciones, entonces veo mensaje, espacio asociado y fecha/hora; al seleccionar uno puedo abrir el espacio relacionado. | 13/18 seleccionaron notificaciones como funcionalidad deseada en los datos de referencia. | Podría | M | 3 | Pendiente |
| HU11 | Como estudiante, quiero acceder a las secciones principales desde una navegación consistente para encontrar rápidamente la información que necesito. | Dado que estoy en cualquier sección principal, cuando selecciono una opción de la barra de navegación, entonces accedo a la pantalla correspondiente y puedo identificar claramente en qué sección me encuentro. | Revisión del prototipo: enlaces internos estaban configurados como Open link a 127.0.0.1; heurísticas H3 y H4. | Debe | M | 1 | Pendiente |
| HU12 | Como estudiante, quiero recibir un mensaje claro cuando no haya espacios disponibles o falten datos para saber cómo continuar. | Dado que no hay resultados o no se puede consultar la disponibilidad, cuando abro la búsqueda o el espacio, entonces veo un mensaje y una acción para reintentar, quitar filtros o explorar alternativas. | Inspección del prototipo; heurísticas H1 (visibilidad del estado) y H9 (recuperación de errores). | Debería | S | 4 | Pendiente |

**Estados:** Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

## Estimación del esfuerzo

- **S:** aproximadamente 2 horas.
- **M:** aproximadamente 4 horas.
- **L:** aproximadamente 8 horas.

Las estimaciones son referencias de planificación. Las historias que superen una talla L deben dividirse en historias más pequeñas.

## Condiciones de implementación

- **Tecnología:** HTML, CSS y JavaScript.
- **Accesibilidad:** abrir en navegador desde computador y dispositivo móvil.
- **Navegación:** secciones principales conectadas con comportamiento consistente.
- **Persistencia:** reportes y favoritos deben conservarse en el navegador después de recargar o volver a abrir la aplicación.
- **Funcionalidad:** botones, formularios y opciones deben ejecutar acciones verificables.
- **Diseño:** conservar la identidad visual y patrones de interacción del primer Figma enlazado en docs/03-figma.md.

## Plan de sprints

| Sprint | Fechas del backlog | Objetivo | Historias |
|---|---|---|---|
| 1 | 7–13 dic 2026 | Construir el esqueleto navegable, estructura visual principal y publicar una primera versión accesible por URL. | HU01, HU02, HU03, HU04, HU11 |
| 2 | 14–20 dic 2026 | Implementar consulta de biblioteca, cafetería y laboratorios para mostrar disponibilidad, ocupación y ubicación. | HU05, HU06, HU07 |
| 3 | 4–10 ene 2027 | Incorporar búsqueda, escaleras, reportes, favoritos y notificaciones, manteniendo consistencia. | HU08, HU09, HU10 |
| 4 | 11–17 ene 2027 | Integrar, verificar funcionalidades, corregir errores y realizar pruebas con estudiantes. | HU12 e integración |

## Revisión INVEST

| Principio | Aplicación documentada |
|---|---|
| Independiente | Las historias representan funcionalidades diferenciadas y se pueden desarrollar y verificar sin dependencias innecesarias. |
| Negociable | Expresan necesidades y beneficios del estudiante sin imponer una solución técnica. |
| Valiosa | Cada historia responde a una necesidad identificada en el problema o en los datos de referencia. |
| Estimable | Incluyen talla S o M para aproximar el esfuerzo. |
| Pequeña | Se revisaron historias amplias para procurar completarlas dentro de un sprint. |
| Testeable | Cada historia tiene al menos un criterio de aceptación verificable. |

## Responsables del Sprint 1

| Historia | Responsable principal | Apoyo / validación |
|---|---|---|
| HU01 — Mapa/directorio | Joel Cruz | Suri Arias revisa contenido y flujo. |
| HU02 — Biblioteca | Suri Arias | Joel Cruz prueba ubicación y acceso. |
| HU03 — Cafetería | Juan Pablo Vázquez | Suri Arias valida espera y claridad. |
| HU04 — Actualización | Joel Cruz | Juan Pablo revisa formato de fecha/hora. |
| HU11 — Navegación | Juan Pablo Vázquez | Suri valida rutas; Joel prueba enlaces. |

## Nota de alcance respecto al Figma seleccionado

El backlog se conserva como fue entregado en el Taller ágil. Sin embargo, HU07 (directorio de escaleras) y HU10 (pantalla independiente de notificaciones) no aparecen como pantallas independientes en el primer archivo de Figma seleccionado por el equipo. No deben darse por implementadas ni incorporarse al diseño sin registrar y justificar una decisión de alcance. HU08, HU09 y HU06 sí corresponden a secciones visibles del primer archivo.
