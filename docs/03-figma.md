# 03. Prototipo de Figma

- **Enlace al archivo de Figma:** [Campus Vivo — Prototipo HCI](https://www.figma.com/design/I1LAnVV2LEGo8Z82dllPlB/Campus-Vivo-%E2%80%94-Prototipo-HCI?node-id=14-2&t=mFrLutCiAnBFs3OX-1)
- **Versión elegida para implementar:** el primer archivo enviado por el equipo, con diez pantallas. El archivo “Sin título” enlazado en el informe de mejora es una versión distinta y no sustituye este diseño.
- **Formato:** aplicación móvil de 390 px de ancho. La plantilla debe utilizar data-vista="celular" para que en computador se vea dentro de un marco de teléfono.
- **Flujo principal:** Inicio → Espacios → detalle del espacio (Biblioteca, Cafetería o Laboratorios) → Reportar; también Inicio/Espacios → Buscar necesidad → Resultados. Favoritos y Perfil son secciones complementarias.

## Pantallas

Las diez secciones principales del primer archivo son las siguientes. La referencia visual y los textos completos se encuentran en el archivo de Figma enlazado. No se incorporan capturas PNG en este repositorio todavía; no se debe sustituir el archivo seleccionado por imágenes o pantallas del segundo prototipo.

### 1. Inicio

- **Para qué sirve:** ofrecer una vista general del campus, acceso a búsqueda y un resumen de espacios destacados.
- **Textos exactos identificados:** “CampusVivo”; “Encuentra tu espacio”; “Buscar biblioteca, cafetería o laboratorio”; “Domingo · Campus UDLA” (texto que aparece en el diseño); “Tu campus, en tiempo real”; “Encuentra un espacio que se adapte a lo que necesitas.”; “Mapa del campus”; “Actualizado”; “Espacios destacados”; “Ver todos”.
- **Datos de demostración visibles:** Biblioteca · 87 %; Cafetería · 18 min; Labs · 7 libres; biblioteca con 12 puestos libres; cafetería con espera de 18 min.
- **Navegación inferior:** Mapa, Espacios, Guardados y Perfil.
- **Qué pasa al tocar:** la búsqueda permite localizar espacios; los pines y tarjetas deben abrir el detalle del espacio correspondiente; la navegación inferior abre la sección elegida.

### 2. Espacios

- **Para qué sirve:** consultar el directorio de espacios y filtrarlos por categoría.
- **Textos identificados:** “Explora el campus”; “Todos los espacios”; “Consulta la disponibilidad antes de desplazarte.”; “Buscar un espacio…”; “Por categoría”; “Filtros”; “Todos”; “Estudio”; “Comida”; “Laboratorios”; “Disponibilidad ahora”.
- **Qué pasa al tocar:** las categorías filtran el directorio y cada tarjeta abre su ficha.

### 3. Biblioteca

- **Para qué sirve:** consultar el estado de la biblioteca antes de desplazarse.
- **Información prevista en el proyecto:** ocupación, puestos libres, ruido y ubicación por zona o piso.
- **Qué pasa al tocar:** volver regresa a la sección anterior; la opción de guardar permite añadir la biblioteca a Favoritos; desde la ficha se puede continuar al reporte del ambiente.

### 4. Cafetería

- **Para qué sirve:** conocer la ocupación y el tiempo estimado de espera.
- **Información prevista en el proyecto:** ocupación y espera expresada en minutos. La espera es estimada, no una medición garantizada.
- **Qué pasa al tocar:** se puede guardar el espacio, regresar o continuar al reporte cuando esa acción esté disponible.

### 5. Laboratorios

- **Para qué sirve:** revisar si un laboratorio se ajusta a la actividad del estudiante.
- **Información prevista en el proyecto:** estado de disponibilidad, ubicación, horario y recursos/equipos.
- **Qué pasa al tocar:** volver permite regresar al directorio; la ficha presenta información del laboratorio.

### 6. Buscar necesidad

- **Para qué sirve:** iniciar una búsqueda a partir de la actividad del estudiante, en lugar de obligarlo a conocer primero la categoría del lugar.
- **Necesidades documentadas en el proyecto:** estudiar en silencio, comer rápido, reunirse o trabajar con laptop.
- **Qué pasa al tocar:** al seleccionar una necesidad y continuar, se muestran los resultados correspondientes.

### 7. Resultados

- **Para qué sirve:** comparar espacios que pueden ajustarse a la necesidad elegida.
- **Información prevista:** nombre, ubicación y estado/ocupación del espacio para facilitar la elección.
- **Qué pasa al tocar:** seleccionar un resultado abre el detalle del espacio; volver permite ajustar la búsqueda.

### 8. Reportar

- **Para qué sirve:** permitir que el estudiante aporte una observación breve sobre el ambiente de un espacio.
- **Estados del proyecto:** Tranquilo, Normal y Saturado.
- **Qué pasa al tocar:** el estudiante selecciona el espacio y su estado; al enviar debe recibir una confirmación visible. Los reportes se conservan localmente en el navegador en esta versión académica.

### 9. Favoritos / Guardados

- **Para qué sirve:** acceder rápidamente a espacios guardados.
- **Textos identificados en la sección:** “Tus espacios preferidos”; “Guardados”; “Accede rápidamente a los lugares que consultas con frecuencia.”; “Consejo”; “Guarda espacios desde su pantalla de detalle para tenerlos aquí a mano.”
- **Qué pasa al tocar:** seleccionar una tarjeta abre el detalle del lugar; se puede quitar un espacio de favoritos.

### 10. Perfil

- **Para qué sirve:** agrupar preferencias y accesos complementarios.
- **Elementos identificados:** “Perfil”; “Estudiante UDLA”; “Campus Quito”; “Preferencias”; “Notificaciones”; “Espacios favoritos”; “Acerca de Campus Vivo”.
- **Qué pasa al tocar:** los accesos abren la sección o información correspondiente. El primer archivo contiene la pantalla Perfil; no se implementará una pantalla independiente de notificaciones que solo aparece en el segundo prototipo.

## Decisiones de implementación y fidelidad

- Conservar la identidad verde, tipografía Inter, tarjetas claras, bordes redondeados y navegación inferior.
- Mantener el ancho de referencia móvil de 390 px y el comportamiento de una aplicación de teléfono.
- Conservar los nombres, etiquetas y jerarquía de las diez pantallas seleccionadas.
- Mantener los números de ocupación, puestos, espera y equipos como datos de demostración; identificarlos como referenciales.
- No agregar al flujo pantallas de escaleras, detalles de escaleras, reporte enviado ni notificaciones independientes procedentes del segundo archivo de Figma.

## Cambios del P2 respecto a la propuesta inicial

| Cambio documentado | Dato que lo justifica (referencia del informe, n = 18) | Relación con el primer Figma |
|---|---|---|
| Mostrar información de ocupación y espera en cafetería. | 15/18 completaron la tarea; 14/18 seleccionaron el tiempo de espera. E1 pidió aclarar si la espera es aproximada y mostrar la última actualización. | La pantalla Cafetería forma parte del primer Figma; verificar que la implementación conserve el tiempo estimado y su contexto. |
| Mostrar puestos, ruido y datos útiles de biblioteca. | 17/18 completaron la tarea. E2 pidió localizar puestos por zonas/pisos y distinguir áreas individuales y grupales. | La pantalla Biblioteca forma parte del primer Figma. |
| Presentar información específica de laboratorios. | 16/18 completaron la tarea. E3 destacó horarios, equipos, ubicación y condiciones de acceso. | La pantalla Laboratorios forma parte del primer Figma. |
| Incorporar búsqueda por necesidad y resultados. | 12/18 seleccionaron recomendaciones de espacios menos concurridos. | Buscar necesidad y Resultados aparecen como pantallas del primer Figma. |
| Facilitar acceso a lugares guardados. | Se documentó como una mejora complementaria de navegación. | Favoritos y Perfil aparecen en el primer Figma. |

**Alcance:** las cifras anteriores son datos de referencia transcritos del informe de mejora y no una medición nueva de la versión de diez pantallas.
