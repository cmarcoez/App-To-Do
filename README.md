
# App To-Do

Aplicación web simple de lista de tareas (To-Do) que permite a los usuarios agregar, marcar como completadas y gestionar tareas diarias. La interfaz muestra la fecha actual (día y mes) y utiliza una ventana modal para añadir nuevas tareas.


## Autores

- [cmarcoez](https://www.github.com/cmarcoez)


## Características

- Visualización de fecha: Muestra automáticamente el día de la semana, número del día y mes actual en el encabezado.
- Lista de tareas: Una lista desordenada donde cada tarea se representa con un elemento `<li>` y un checkbox para marcar como completada.
- Agregar tareas: Botón para abrir una ventana modal y añadir nuevas tareas con validación (no permite tareas vacías).
- Interfaz modal: Ventana emergente que se abre al hacer clic en "Añadir tarea" y se cierra al confirmar o al hacer clic fuera de ella.
- Diseño responsivo.

## Uso

- Visualizar fecha: Al cargar la página, se muestra automáticamente el día de la semana, número del día y mes actual.
- Agregar tareas: 
1. Haz clic en el botón "Añadir tarea"y se abrirá la ventana modal.
 2. Ingresa el texto de la tarea en el campo de entrada (no se permiten tareas vacías; se muestra una alerta si está vacío).
 3. Haz clic en "Añadir" para agregarla a la lista y cerrar la modal.

- Marcar tarea como completada: Usa el checkbox junto a cada tarea para marcarla como hecha; se tachará el texto de la tarea.
- Cerrar modal: Haz clic fuera de la ventana modal para cerrarla sin agregar tarea.

##  Tecnologías utilizadas

- HTML5: Estructura de la aplicación.
- CSS: Estilos para la interfaz.
- JavaScript: Lógica para manejar la fecha, agregar tareas, marcar como completadas y gestionar la ventana modal.


## Instalación

Clona este proyecto:

```bash
  $ git clone https://github.com/cmarcoez/App-To-Do.git
```
    
    
