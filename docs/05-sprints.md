# 05. Sprints

Este registro distingue el plan del backlog de las actividades que ya están verificadas en el repositorio. Una historia solo se marca como Hecha cuando su criterio de aceptación se cumple en la aplicación publicada.

## Sprint 1 (semana 12)

- **Objetivo:** construir el esqueleto navegable de CampusVivo, implementar la estructura visual principal y publicar una primera versión accesible mediante una URL pública.
- **Historias comprometidas:** HU01, HU02, HU03, HU04 y HU11.

### Qué se hizo

Se adaptó la plantilla del curso a la identidad visual de CampusVivo y se creó una primera implementación con las diez secciones del primer Figma seleccionado. Se añadieron navegación, directorio y filtros, fichas de espacios, búsqueda por necesidad, favoritos con almacenamiento local, formulario de reporte y ajuste de tamaño de texto.

La aplicación se publicó mediante GitHub Pages en:

https://suriariaspin-tech.github.io/Campus-Vivo-UDLA/

El despliegue de GitHub Actions terminó correctamente. Suri realizó una revisión inicial de la versión publicada e informó que se visualiza y funciona correctamente. La revisión detallada de cada criterio de aceptación y las pruebas con participantes todavía deben registrarse por separado.

| Historia | Qué se construyó | Quién la revisó | Commit / evidencia |
|---|---|---|---|
| HU01 | Inicio con mapa ilustrado, tarjetas destacadas y directorio navegable. | Suri Arias: revisión inicial de la aplicación publicada. | Implementación en rama main; validar el criterio completo. |
| HU02 | Ficha de Biblioteca con ocupación, puestos libres y ruido referenciales. | Pendiente de prueba específica. | Pendiente de registrar prueba del criterio. |
| HU03 | Ficha de Cafetería con ocupación y espera estimada referenciales. | Pendiente de prueba específica. | Pendiente de registrar prueba del criterio. |
| HU04 | Se muestra una nota de actualización de demostración en las fichas. | Pendiente de comprobar formato y claridad. | Pendiente de prueba del criterio. |
| HU11 | Barra inferior con acceso a Mapa, Espacios, Guardados y Perfil. | Suri Arias: revisión inicial de la aplicación publicada. | Pendiente de registrar prueba de todas las rutas. |

### Prueba funcional de HU01 realizada por el equipo

- **Fecha:** 20 de diciembre de 2026.
- **Aplicación probada:** https://suriariaspin-tech.github.io/Campus-Vivo-UDLA/
- **Responsable de la comprobación:** Suri Arias.
- **Tipo de prueba:** recorrido funcional exploratorio del criterio de aceptación; no corresponde a la prueba con equipo vecino ni a una medición formal con participantes externos.

| Comprobación | Resultado | Observación |
|---|---|---|
| Los marcadores de Biblioteca, Cafetería y Laboratorios abren sus fichas. | Correcto | La responsable confirmó que los tres marcadores funcionan. |
| El directorio muestra los espacios y los filtros de categoría responden. | Correcto | Se probaron las categorías Estudio, Comida y Laboratorios. |
| Se puede regresar desde una ficha a la sección anterior. | Correcto | La responsable confirmó que conserva la sección anterior. |

**Resultado de HU01:** aprobada en esta comprobación funcional. No se identificaron fallos, por lo que no se requirieron correcciones para esta historia. Se marca como **Hecha** en `docs/04-backlog.md`.

### Prueba con el equipo vecino

No se ha registrado todavía una prueba con un equipo vecino ni se dispone de una ficha de resultados. No se inventan participantes, tiempos ni comentarios.

### Diferencias con el Figma y decisión

| Diferencia identificada al revisar la implementación inicial | Decisión | Dato o razón |
|---|---|---|
| El mapa de la aplicación es una ilustración construida con CSS y no una cartografía exacta del campus. | Mantenerlo provisionalmente y revisar fidelidad. | El primer Figma presenta un mapa ilustrado; la implementación demuestra la relación espacial y permite abrir fichas. |
| Las cifras de ocupación, puestos, espera y equipos son demostrativas. | Mantenerlas, identificándolas como datos simulados. | El proyecto no cuenta con integración institucional o sensores en vivo. |
| El flujo utiliza navegación interna mediante enlaces con hash. | Mantener y probar todos los destinos. | Evita enlaces locales a 127.0.0.1 y mantiene la navegación dentro de la aplicación. |
| La plantilla inicial de demostración fue reemplazada por las secciones de CampusVivo. | Corregido en la implementación inicial. | El primer Figma define diez secciones documentadas en docs/03-figma.md. |
| Se añadió un control Aa para aumentar el tamaño del texto. | Mantener como ajuste de accesibilidad complementario. | Apoya la legibilidad sin cambiar el flujo principal. |

### Fidelidad al cerrar el sprint

- **Cómo se ve:** primera implementación disponible; falta una comparación pantalla por pantalla con Figma.
- **Qué hace:** primera versión con interacciones principales; falta validar cada criterio de aceptación y persistencia.
- **Evidencia que falta:** pruebas específicas de HU01–HU04 y HU11, revisión del equipo vecino y registro de diferencias finales.

### Al cerrar: qué sigue y qué nos frena

La URL pública ya está disponible. El siguiente paso es probar cada historia en la aplicación publicada, especialmente la persistencia de favoritos y reportes, los filtros, el flujo de búsqueda y el regreso entre pantallas. Después se corrigen las diferencias visuales identificadas y se documentan los resultados reales de las pruebas.
