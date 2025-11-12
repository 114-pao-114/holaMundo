const eliminar = (event)=> {
    console.log(event)
    const elementoEliminar = document.getElementById (event.target.id)
    elementoEliminar.remove()

}
const MiFuncionFlecha=(e) => {
    e.preventDefault();
    const elementoUsuario = document.querySelector("#divUsuario input")
    let nombre = elementoUsuario.value
    /*alert("Hola mundo, "+ nombre)*/
    const nuevoBoton = document.createElement("button")
    nuevoBoton.setAttribute("type", "button")
    nuevoBoton.addEventListener ("click", eliminar)
    nuevoBoton.setAttribute("id", "boton" + contador)
    nuevoBoton.setAttribute("class", "button is-link")
    nuevoBoton.style.margin = "20px"
    nuevoBoton.innerHTML="boton" + contador
    document.body.appendChild(nuevoBoton)
    console.log ("Hola Mundo")
    contador = contador + 1;  
}
let contador = 0

const elemetoBoton = document.getElementById("boton_submit")
elemetoBoton.addEventListener("click", MiFuncionFlecha)