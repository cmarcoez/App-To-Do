/* VARIABLES */

const fecha = new Date();
const diasSemana = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

const meses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

/* Variables para el horario actual */
const diaSemana = diasSemana[fecha.getDay()];
const numeroDia = fecha.getDate();
const mes = meses[fecha.getMonth()];
const dia = document.getElementById("dia");
const mesDOM = document.getElementById("mes");

/* Variables para los elementos de la lista de tareas */
const lista = document.querySelector(".lista-tareas");
const btnAgregarTarea = document.getElementById("agregar-tarea");
const modal = document.getElementById("ventana-modal");
const inputTarea = document.getElementById("nueva-tarea");
const btnConfirmarTarea = document.getElementById("btn-confirmar-tarea");

dia.textContent = `${diaSemana}, ${numeroDia}`;
mesDOM.textContent = mes;

/* FUNCIONES */
/* Función para cerrar la ventana modal */
function cerrarModal() {
  modal.classList.add("hidden");
}

/* Función para agregar tareas a la lista de tareas */
function agregarNuevaTarea() {
  const nuevaTarea = inputTarea.value.trim();

  if (!nuevaTarea) {
    alert("Por favor introduce una tarea válida");
    return;
  }

  /* Elemento li */
  const li = document.createElement("li");
  li.classList.add("elemento-lista");
  li.textContent = nuevaTarea;

  /* Checkbox */
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("checkbox-tarea");

  /* Función para que al clicar en el checkbox se aplique el estilo
  CSS con la clase 'completada' */
  checkbox.addEventListener("change", function () {
    if (this.checked) {
      li.classList.add("completada");
    } else {
      li.classList.remove("completada");
    }
  });

  li.appendChild(checkbox);
  lista.appendChild(li);

  /* Limpiar el valor del input al ser enviado */
  inputTarea.value = "";
  cerrarModal();
}

/* EVENT LISTENERS */
/* Abrir la ventana modal con el botón con clase 'agregar-tarea' */
btnAgregarTarea.addEventListener("click", () => {
  modal.classList.remove("hidden");
});

/* Agregar la tarea escrita en el input */
btnConfirmarTarea.addEventListener("click", agregarNuevaTarea);

/* Al clicar afuera de la ventana modal se cerrará ésta */
window.addEventListener("click", (evento) => {
  if (evento.target == modal) {
    cerrarModal();
  }
});
