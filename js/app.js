function cambiarTitulo(){
    console.log ('desde la funcion cambiar el titulo')
//1- Buscar el elemento que modificar
const tituloH3= document.getElementById ('titulo')
//const titulo= document.getElementById ('titulo2') // si paso un id incorrecto devuelve null
console.log(tituloH3)
//2- Modificar el texto del titulo
tituloH3.textContent= 'Titulo cambiado desde JS'
tituloH3.classList.add('text-warning')
}