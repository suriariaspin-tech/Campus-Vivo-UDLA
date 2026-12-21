# 01. Persona y hallazgos del Progreso 1

## Persona

La persona es un arquetipo utilizado para orientar el diseño. No debe interpretarse como una persona validada estadísticamente ni como el registro de una entrevista individual.

| Campo | Contenido |
|---|---|
| Nombre y edad | Thais Delgado, 19 años (persona ficticia/arquetipo de diseño). |
| Ocupación y contexto | Estudiante universitaria que permanece varias horas en el campus y suele tener espacios de 5 a 60 minutos entre clases. |
| Objetivo con la interfaz | Encontrar rápidamente un lugar que se adapte a lo que necesita en ese momento: estudiar, descansar, reunirse o comprar comida. |
| Frustraciones | Llegar a un lugar y encontrarlo lleno, ruidoso o con una fila larga; perder tiempo recorriendo otros pisos o edificios; no saber si la información sigue vigente. |
| Dispositivo y habilidades | Consulta principalmente desde el teléfono mientras se desplaza por el campus. Se prioriza una interacción móvil breve y comprensible. |
| De dónde sale | Persona presentada en los materiales del prototipo de CampusVivo. Los documentos disponibles no aportan una muestra que permita afirmar que Thais sea una participante real. |

## Escenario

Thais tiene un espacio libre entre clases y quiere adelantar un trabajo en un lugar tranquilo. Antes de caminar hasta la biblioteca, abre CampusVivo y consulta el mapa. Revisa la ocupación, los puestos libres y el nivel de ruido; si la biblioteca no se ajusta a lo que necesita, busca otra opción mediante los filtros de necesidad y compara los resultados. Cuando llega al espacio elegido, puede reportar si el ambiente está tranquilo, normal o saturado para aportar información a otros estudiantes.

## Hallazgos de la evaluación heurística (Nielsen)

Los materiales del P1 documentan riesgos de uso y respuestas de diseño. No incluyen una puntuación de gravedad 0–4 para cada hallazgo; por eso no se asigna una cifra no registrada.

| # | Heurística | Riesgo de uso identificado y respuesta de diseño | Gravedad (0 a 4) |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | El estudiante no sabe si el estado del espacio sigue vigente. Mostrar la última actualización y, cuando exista, la cantidad de reportes recientes. | No registrada |
| 2 | Coincidencia entre el sistema y el mundo real | Los términos poco naturales dificultan entender la información. Usar palabras cotidianas como puestos libres, fila, ruido y cerca. | No registrada |
| 3 | Control y libertad del usuario | Si un espacio está lleno, el usuario puede quedarse sin salida. Ofrecer alternativas cercanas y permitir regresar al mapa sin perder el contexto. | No registrada |
| 4 | Consistencia y estándares / accesibilidad | Un estado comunicado solo mediante color puede interpretarse mal. Acompañar el color con texto y símbolo: Disponible, Normal y Saturado. | No registrada |
| 6 | Reconocimiento antes que recuerdo | El usuario tendría que recordar qué filtro elegir. Mostrar objetivos visibles como Estudiar en silencio, Comer rápido y Reunirme. | No registrada |
| 8 | Diseño estético y minimalista | Demasiada información en el mapa puede saturar la pantalla. Mostrar un resumen y dejar el detalle bajo demanda. | No registrada |

## Patrones de Tidwell utilizados o propuestos

| Patrón | Aplicación en CampusVivo |
|---|---|
| Instant Gratification | Mostrar información útil del campus desde la pantalla de Inicio sin exigir configuraciones previas. |
| Satisficing | Resumir la condición de un espacio con estados fáciles de interpretar para que el estudiante pueda decidir con rapidez. |
| Safe Exploration | Permitir comparar espacios, cambiar filtros y regresar al mapa sin consecuencias. |
| Microbreaks | Diseñar consultas y reportes breves que puedan realizarse entre clases. |
| Spatial Memory | Mantener una organización espacial estable del mapa y una navegación consistente. |
| Social Proof and Collaboration | Utilizar reportes voluntarios y agregados para enriquecer la información del ambiente, sin identificar a estudiantes individuales. |
