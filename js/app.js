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
  const tituloH3 = document.querySelector('#titulo')
  console.log(tituloH3)
  tituloH3.innerHTML = 'Titulo realizado con <b>InnerHTML</b>'
}

//agregar un evento desde js
/*const btnInnerHTML = document.getElementsByClassName('btn-outline-warning')
console.log(btnInnerHTML [0])*/
const btnInnerHTML = document.querySelector(".btn-outline-warning");
console.log(btnInnerHTML);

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

//===IMPORTANTE: El InnerHTML solo utilizasrlo si es necesario, simpre la mejor practica es in con textContent===