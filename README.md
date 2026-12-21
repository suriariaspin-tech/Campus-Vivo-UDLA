URL pública (pendiente de activar GitHub Pages): https://suriariaspin-tech.github.io/Campus-Vivo-UDLA/

# CampusVivo — UDLA

Aplicación web móvil para consultar los espacios del campus, conocer su disponibilidad y elegir dónde ir según la necesidad del estudiante.

**Equipo:** NRC 5447 · Joel Cruz, Juan Pablo Vázquez y Suri Arias.  
**Repositorio:** https://github.com/suriariaspin-tech/Campus-Vivo-UDLA  
**Prototipo de Figma utilizado:** [Campus Vivo — Prototipo HCI](https://www.figma.com/design/I1LAnVV2LEGo8Z82dllPlB/Campus-Vivo-%E2%80%94-Prototipo-HCI?node-id=14-2&t=mFrLutCiAnBFs3OX-1)

> La URL pública indicada está prevista para GitHub Pages; todavía debe activarse en Settings → Pages y comprobarse cuando la aplicación esté implementada.

## Qué es CampusVivo

CampusVivo ayuda a estudiantes de la UDLA a decidir qué espacio les conviene utilizar antes de desplazarse. Presenta un mapa del campus y datos referenciales de biblioteca, cafetería y laboratorios, además de búsqueda por necesidad, reportes del ambiente, favoritos y perfil.

Los datos de ocupación, puestos, espera y equipos incluidos en el prototipo son simulados para demostrar la interacción. No existe una conexión real con sensores ni sistemas institucionales.

## Estructura del repositorio

| Contenido | Ubicación |
|---|---|
| Descripción del proyecto | [docs/00-proyecto.md](docs/00-proyecto.md) |
| Persona y heurísticas del P1 | [docs/01-persona.md](docs/01-persona.md) |
| Investigación y datos de referencia del P2 | [docs/02-investigacion.md](docs/02-investigacion.md) |
| Prototipo y flujo de Figma | [docs/03-figma.md](docs/03-figma.md) |
| Historias y plan de sprints | [docs/04-backlog.md](docs/04-backlog.md) |
| Registro de sprint | [docs/05-sprints.md](docs/05-sprints.md) |
| Uso de IA | [docs/06-ia.md](docs/06-ia.md) |
| Tecnología y publicación | [docs/07-tecnologia.md](docs/07-tecnologia.md) |
| Sistema visual | [docs/DESIGN.md](docs/DESIGN.md) |
| Aplicación web | index.html, css/ y js/ |
| Prompts de trabajo | [prompts/](prompts/) |

## Tecnología prevista

Se utiliza la plantilla del curso con HTML, CSS y JavaScript sin proceso de compilación. La persistencia local de reportes y favoritos se realizará con localStorage. La publicación prevista es GitHub Pages.

Para abrir la versión local, se puede abrir index.html en un navegador. En VS Code o Codespaces también se puede utilizar Live Server. Los pasos de publicación se describen en [docs/07-tecnologia.md](docs/07-tecnologia.md).

## Cómo colaborar

El repositorio es público. Para editarlo desde GitHub, se puede usar Code → Codespaces o clonar el repositorio con GitHub Desktop y abrirlo en VS Code. Antes de realizar cambios, revisar los documentos de docs/ y las historias del sprint correspondiente.

Nunca subir claves, tokens ni contraseñas al repositorio.

## Estado de la entrega

La documentación inicial se está adaptando a los materiales de CampusVivo. La aplicación todavía debe implementarse, probarse en celular y computador, y publicarse. Los estados de las historias y las pruebas deben actualizarse únicamente después de comprobar cada funcionalidad.
