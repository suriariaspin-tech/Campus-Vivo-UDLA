# 07. Tecnología

## Qué usamos y por qué

CampusVivo se desarrollará a partir de **la plantilla del curso**, utilizando HTML, CSS y JavaScript sin proceso de compilación (build). Esta opción se eligió porque el proyecto es una aplicación móvil de interacción y el equipo puede trabajar directamente con los archivos del repositorio, sin instalar dependencias ni mantener un servidor propio.

- **Tecnologías:** HTML para las pantallas y estructura; CSS para estilos y adaptación a celular/computador; JavaScript para navegación, filtros, reportes y favoritos.
- **Plantilla:** [hci-proyecto-template](https://github.com/AndSanG/hci-proyecto-template).
- **IA utilizada como apoyo:** ChatGPT para revisar el prototipo, organizar la documentación y apoyar la implementación. El equipo debe verificar y corregir las propuestas.
- **Publicación elegida:** GitHub Pages desde la rama main y la carpeta raíz del repositorio.
- **Almacenamiento:** localStorage para conservar reportes y favoritos en el mismo navegador. Los datos de ocupación y disponibilidad son simulados.

Ventaja: tecnología sencilla y directamente publicable desde GitHub. Limitación: localStorage solo conserva información en el navegador de cada dispositivo; no sincroniza reportes ni favoritos entre estudiantes.

## Cómo se ejecuta

1. Clonar o descargar el repositorio.
2. Abrir index.html directamente en un navegador. No se necesita npm install ni un proceso de compilación.
3. Para trabajar desde VS Code o GitHub Codespaces, abrir la carpeta del proyecto y, opcionalmente, usar Live Server para recargar los cambios automáticamente.
4. Los datos guardados se administran mediante las funciones de js/datos.js.

## Cómo se publica

La publicación seleccionada es GitHub Pages. La configuración pendiente es:

1. Abrir el repositorio suriariaspin-tech/Campus-Vivo-UDLA.
2. Entrar en **Settings → Pages**.
3. En **Build and deployment**, seleccionar **Deploy from a branch**.
4. Seleccionar la rama main y la carpeta /(root); guardar.
5. Esperar a que GitHub Pages complete la publicación y comprobar el enlace público desde un navegador y un celular.

La URL prevista es https://suriariaspin-tech.github.io/Campus-Vivo-UDLA/. Debe considerarse publicada solo después de activar Pages y abrir correctamente el enlace. Cada actualización confirmada en main se publica automáticamente cuando finaliza el despliegue.

## Qué tendría que saber otra persona para seguir

- index.html: estructura y secciones/pantallas de la aplicación.
- css/tokens.css: colores, tipografía, radios, espaciado y dimensiones del marco móvil.
- css/estilos.css: estilos y comportamiento adaptable.
- js/app.js: navegación entre pantallas y lógica de interacción.
- js/datos.js: lectura, escritura y eliminación de datos en localStorage.
- docs/03-figma.md: enlace, pantallas y flujo del primer prototipo seleccionado.
- docs/04-backlog.md: historias, criterios de aceptación, prioridades y sprints.

Los datos de demostración no proceden de una fuente institucional en vivo. Los reportes y favoritos son locales al navegador. No se deben incluir claves, tokens ni contraseñas en el repositorio.
