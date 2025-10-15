/*
====SIEMPRE DEBO TENER MI CODIGO ORDENADO
PRIMERO: LAS FUNCIONES
SEGUNDO: LAS VARIABLES QUE YO DECLARO
TERCERO: EL RESTO DE LA LOGICA
*/

function cambiarTitulo() {
  console.log("desde la funcion cambiar el titulo");

  //1- Buscar el elemento que modificar
  const tituloH3 = document.getElementById("titulo");
  //const titulo= document.getElementById ('titulo2') // si paso un id incorrecto devuelve null
  console.log(tituloH3);
  //2- Modificar el texto del titulo
  tituloH3.textContent = "Titulo cambiado desde JS";
  tituloH3.classList.add("text-warning");
}

function modificarTituloH3() {
  console.log("desde la funcion modificar el titulo H3");
  const tituloH3 = document.querySelector("#titulo");
  console.log(tituloH3);
  tituloH3.innerHTML = "Titulo realizado con <b>InnerHTML</b>";
}

const cargarNombres = (e) => {
  e.preventDefault();
  //===LOGICA===
  //tomar el texto que escribimos en el imput
  const inputNombre = document.querySelector("input");
  console.log(inputNombre.value);

  //adicionar el nombre en la lista
  //? Opcion 1: usar la opcion createElement
  const li = document.createElement("li");
  console.log(li); //<li></li>
  li.textContent = inputNombre.value; // <li>Nombre que agregue al input</li>
  li.className = "list-group-item";
  //li.classList.add('list-group-item')
  const lista = document.getElementById("listaNombres");
  lista.appendChild(li);

  //? Opcion 2: innerHTML
  // lista.innerHTML += `<li class="list-group-item">${inputNombre.value}</li>`;
  //limpiar el formulario
  formulario.reset();
};

const cambiarEstilo = () => {
  const titulo = document.getElementById("tituloSetinterval");
  idIntervalo = setInterval(() => {
    titulo.classList.toggle("d-none");
  }, 2000);
};
let idIntervalo = null;
console.log("idIntervalo:" + idIntervalo);

//agregar un evento desde js
/*const btnInnerHTML = document.getElementsByClassName('btn-outline-warning')
console.log(btnInnerHTML [0])*/
//Variables globales
const btnInnerHTML = document.querySelector(".btn-outline-warning");
const btnOcultar = document.querySelector(".btn-danger");
const formulario = document.querySelector("form");
const btnEliminar = document.querySelector(".btn-outline-danger");
const btnSetInterval = document.querySelector(".btn-outline-success");
const btnDetenerSetInterval = document.querySelector(".btn-success");
const btnSetTimeOut = document.querySelector(".btn-info");

//===REGLA DE SINTAXIS===

//Si la funcion a invocar no tiene parametros, solo escribrir el nombre de la funcion sin ()
btnInnerHTML.addEventListener("click", modificarTituloH3);
/*Ejemplo con parametros

function modificarTituloH3(a, b) {
  console.log("desde la funcion modificar el titulo H3", a, b);
}
//Si la funcion a invocar tiene parametros, debo invocarla dentro de una funcion anonima
btnInnerHTML.addEventListener("click", () => {
  modificarTituloH3("hola", "mundo");
});
*/
//Creo la funcion dentro
btnOcultar.addEventListener("click", () => {
  // Buscar parrafo
  const parrafos = document.getElementsByTagName("p");
  if (btnOcultar.textContent === "Ocultar elemento") {
    //Ocultar el parrafo
    parrafos[2].classList.add("d-none");
    //modificar texto del boton
    btnOcultar.textContent = "Mostrar elemento";
  } else {
    parrafos[2].classList.remove("d-none");
    btnOcultar.textContent = "Ocultar elemento";
  }
});

//Creo la funcion poe fuera
formulario.addEventListener("submit", cargarNombres);

btnEliminar.addEventListener("click", () => {
  //1: Seleccionar el elmento
  const tituloH4 = document.querySelector("h4");
  console.log(tituloH4);
  //2: Eliminarlo del DOM
  tituloH4.remove();
});

/*===IMPORTANTE PARA COLOCAR COMO CRITERIO EN CHAT GPT
1) El InnerHTML solo utilizasrlo si es necesario, simpre la mejor practica es in con textContent
2) Cuando me tengo que hacer cargo de un evento tengo dos caminos, hacerlo desde el index con "onclick" o hacerlo desde JS. A mi me agrada mas hacerlo de JS
===*/

//todo METODOS DEL BOM
//Ejemplos de setInterval y setTimeout
btnSetInterval.addEventListener("click", cambiarEstilo);
btnDetenerSetInterval.addEventListener("click", () => {
  clearInterval(idIntervalo);
});
btnSetTimeOut.addEventListener("click", () => {
  const titulo = document.getElementById("tituloTimeout");
  setTimeout(() => {
    titulo.classList.toggle("text-info");
  }, 1500);
});


//====Para crear esta logica utilizamos DOM y BOM=====
setInterval(() => {
  const fecha = new Date();
  //console.log(fecha)
  //console.log(fecha.getHours())
  //console.log(fecha.getMinutes())
  //console.log(fecha.getMonth())
  //console.log(fecha.getDay())
  //console.log(fecha.getHours())

  //console.log(`${fecha.getHours()}: ${fecha.getMinutes()}: ${fecha.getSeconds()}`)

  const reloj = document.getElementById("reloj");
  reloj.textContent = `${fecha.getHours()}: ${fecha.getMinutes()}: ${fecha.getSeconds()}`;
}, 1000);
