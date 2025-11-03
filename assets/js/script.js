const tareasFijas = [
  { id: 1, tareas: "Hacer la cama", completado: false },
  { id: 2, tareas: "Desayunar", completado: false },
  { id: 3, tareas: "Meditar", completado: false },
];

const inputTarea = document.querySelector("#nuevaTarea");
const listaDeTareas = document.querySelector("#listaTareas");
const btnAgregar = document.querySelector("#btnAgregar");
const total = document.querySelector("#totalTareas");
const realizadas = document.querySelector("#tareasRealizadas");

const agregarTarea = () => {
  const actividades = inputTarea.value.trim();
  if (actividades === "") {
    alert("Debes escribir una tarea");
    return;
  }
  const ultimaTarea = tareasFijas[tareasFijas.length - 1];
  const nuevasActividades = {
    id: ultimaTarea ? ultimaTarea.id + 1 : 1,
    tareas: actividades,
    completado: false,
  };
  tareasFijas.push(nuevasActividades);
  inputTarea.value = "";
  dibujarLista();
};

const dibujarLista = () => {
  listaDeTareas.innerHTML = tareasFijas.map((tarea) => `
    <ol start = ${tarea.id}>
    <li style="text-align: end;">${tarea.tareas}<input id="check" type="checkbox"${tarea.completado ? "checked" : ""} onclick="truefalse(${tarea.id})">
    <button id="eliminar" onclick="eliminarTarea(${tarea.id})">Eliminar</button>
    </li></ol>`).join("");
  total.innerHTML = tareasFijas.length;
  realizadas.innerHTML = tareasFijas.filter((tarea) => tarea.completado).length;
};

const truefalse = (id) => {
  const index = tareasFijas.findIndex((tareas) => tareas.id === +id);
  const estado = tareasFijas[index].completado;
  tareasFijas[index].completado = !estado;
  dibujarLista();
};

const eliminarTarea = (id) => {
  const indice = tareasFijas.findIndex((tarea) => tarea.id === +id);
  tareasFijas.splice(indice, 1);
  dibujarLista();
};

dibujarLista();
btnAgregar.addEventListener("click", agregarTarea);
