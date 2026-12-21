# 00. El proyecto

## Nombre de la aplicación

**CampusVivo — UDLA**

Aplicación web móvil que ayuda a estudiantes a localizar espacios del campus, consultar su estado y escoger una alternativa según lo que necesitan.

## El problema

Un estudiante puede saber dónde están la biblioteca, la cafetería o los laboratorios, pero no necesariamente conoce su disponibilidad antes de desplazarse. La información sobre ocupación, puestos libres, ruido o tiempo de espera se encuentra dispersa o solo se descubre al llegar; esto puede hacerle perder parte del tiempo entre clases recorriendo espacios que no se ajustan a su necesidad.

El problema central es decidir **si conviene ir a un espacio en ese momento**, no solamente localizar dónde está.

## La interfaz original

- **Qué es:** el proyecto no identifica una única aplicación de terceros como interfaz original. El problema elegido es la consulta fragmentada de información sobre espacios universitarios: ubicación, disponibilidad y condiciones de uso.
- **Tarea principal que evaluamos:** consultar información de biblioteca, cafetería o laboratorio antes de desplazarse y decidir si el espacio sirve para la actividad del estudiante.
- **Referencia del proyecto:** la propuesta inicial de CampusVivo y los escenarios de consulta de espacios preparados en el Progreso 1.
- **Captura:** no se ha incorporado una captura independiente de una interfaz original porque no se documentó una aplicación única de referencia.

## Qué significa "funcionando" en este proyecto

1. Se abre desde una URL pública en el computador del laboratorio y en un celular. Como el diseño de Figma es móvil, en computador se muestra dentro de un marco de celular de 390 px (docs/DESIGN.md, Layout).
2. Las tareas principales se completan de principio a fin: consultar la disponibilidad de biblioteca, consultar ocupación y espera de cafetería, encontrar un laboratorio, buscar según una necesidad y registrar un reporte. Los reportes y favoritos se guardan en el navegador mediante localStorage.
3. Cada cambio respecto al prototipo seleccionado se justifica con un hallazgo o dato documentado; no se agregan pantallas del segundo archivo de Figma.
4. Se incorpora una opción sencilla de accesibilidad cognitiva (por ejemplo, lectura más clara o texto ampliado) sin alterar el flujo principal.
5. El repositorio contiene el código y una declaración verificable del uso de IA (docs/06-ia.md).

## Alcance

La versión implementada toma como referencia el primer archivo de Figma, **Campus Vivo — Prototipo HCI**, con diez pantallas: Inicio, Espacios, Biblioteca, Cafetería, Laboratorios, Buscar necesidad, Resultados, Reportar, Favoritos y Perfil.

La ocupación, los puestos libres, el ruido, los tiempos de espera y los equipos se muestran como **datos simulados/de demostración**. No se afirma que la aplicación esté conectada a sensores, sistemas institucionales ni a una base de datos real.

## Fuera de alcance

- Integración real con sensores, cámaras, torniquetes o sistemas internos de la UDLA.
- Ubicación GPS de estudiantes o seguimiento de personas individuales.
- Inicio de sesión institucional y perfiles conectados a Banner.
- Reservas de puestos, salas o laboratorios.
- Notificaciones push o una pantalla independiente de notificaciones.
- El directorio y las fichas de escaleras de madera de los pisos 1, 3 y 5, que aparecen en el informe de una segunda versión de Figma, no en el archivo de diez pantallas seleccionado para esta implementación.
- Puntuaciones de usabilidad posteriores sin una prueba real documentada.
