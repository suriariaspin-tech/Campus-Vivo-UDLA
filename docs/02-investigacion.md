# 02. Investigación del Progreso 2

## Nota sobre la evidencia disponible

El **Informe de mejora del prototipo Campus Vivo** describe una distribución de referencia de 18 respuestas y temas de entrevistas E1, E2 y E3. El mismo informe llama a esas cifras “datos de referencia”; no incluye la base de respuestas, el enlace al formulario, transcripciones de entrevistas, tiempos por tarea, conteos de errores ni una puntuación SUS.

Por esa razón, los valores siguientes se conservan como **datos de referencia reportados en el documento**, no como mediciones independientes verificadas ni como resultados de una nueva prueba. No se completan los datos que el informe no proporciona.

## Línea base reportada en el informe de mejora

| Tarea | Participantes reportados (n) | Éxito | Tiempo promedio | Errores | Observación |
|---|---:|---:|---|---|---|
| T1: consultar disponibilidad de puestos en biblioteca | 18 | 17 de 18 (94,4 %) | No reportado | No reportado | El informe indica que 14 de 17 calificaron la facilidad con 6 o 7 sobre 7. |
| T2: consultar ocupación y tiempo estimado de espera de cafetería | 18 | 15 de 18 (83,3 %) | No reportado | No reportado | Fue la tarea con menor éxito de las tres cifras presentadas. |
| T3: encontrar un laboratorio y consultar su disponibilidad | 18 | 16 de 18 (88,9 %) | No reportado | No reportado | El informe no desglosa tiempos ni tipos de error. |

**SUS de la interfaz original:** No se dispone de una puntuación SUS en el informe de mejora.

## Encuesta: resultados de referencia incluidos en el informe

- **Enlace al formulario:** no aparece en el informe disponible.
- **Respuestas (n):** 18 respuestas, según la distribución de referencia descrita por el informe.
- **Resultados principales:**
  - 14 de 18 seleccionaron la información sobre el tiempo de espera de la cafetería como funcionalidad deseada.
  - 8 de 18 señalaron la actualización de datos como principal aspecto por mejorar.
  - 15 de 18 seleccionaron el mapa interactivo.
  - 13 de 18 seleccionaron las notificaciones de ocupación.
  - 12 de 18 seleccionaron recomendaciones de espacios menos concurridos.
  - Para la biblioteca, el informe indica que 14 de las 17 personas que completaron la tarea calificaron su facilidad con 6 o 7 sobre 7.

Estas cifras se utilizan como referencia para justificar decisiones del rediseño, sin presentarlas como datos crudos auditables.

## Entrevistas: temas consignados en el informe

El informe resume tres temas identificados (E1, E2 y E3). No incluye transcripciones ni citas textuales, por lo que no se inventan frases de participantes.

| Id | Perfil/tema | Tarea o espacio | Hallazgo principal | Cita textual |
|---|---|---|---|---|
| E1 | Tema de cafetería; perfil individual no especificado | Consultar la cafetería | Surgieron dudas sobre si el tiempo de espera es exacto o aproximado. Se pidió mostrar la hora de actualización y alternativas cuando esté saturada. | No incluida en el informe. |
| E2 | Tema de biblioteca; perfil individual no especificado | Consultar biblioteca | Se señaló la necesidad de ubicar puestos libres por pisos o zonas, conocer el ruido y distinguir espacios individuales y grupales. | No incluida en el informe. |
| E3 | Tema de laboratorios; perfil individual no especificado | Consultar laboratorios | Se destacó la importancia de mostrar horarios, equipos disponibles, ubicación específica y condiciones de acceso, como autorizaciones o reservas. | No incluida en el informe. |

## Hallazgos repetidos y decisiones relacionadas

| Hallazgo | Fuente disponible | Implicación para la interfaz |
|---|---|---|
| La información debe indicar su actualidad. | 8 de 18 respuestas de referencia; E1 pidió la última actualización. | Mostrar fecha/hora o antigüedad del dato; aclarar cuando la espera es estimada. |
| La disponibilidad debe ser fácil de consultar antes de desplazarse. | Éxito de referencia de biblioteca 17/18 y cafetería 15/18; mapa interactivo seleccionado por 15/18. | Dar prioridad al mapa, al directorio y a las fichas de los espacios. |
| La información útil cambia según el tipo de espacio. | E1, E2 y E3. | Cafetería: espera; biblioteca: puestos y ruido; laboratorios: equipos, horarios y acceso. |
| El usuario necesita alternativas cuando el primer espacio no conviene. | 12 de 18 seleccionaron recomendaciones de espacios menos concurridos; E1 pidió alternativas para cafetería saturada. | Incluir búsqueda por necesidad y una pantalla de resultados. |

## Validación de la versión de Figma

No se dispone de resultados cuantitativos de una nueva prueba con usuarios para la versión de Figma seleccionada. El informe de mejora propone validar con al menos dos estudiantes las mismas tres tareas (biblioteca, cafetería y laboratorio), registrando éxito, tiempo y errores. Tampoco se dispone de un SUS posterior.
