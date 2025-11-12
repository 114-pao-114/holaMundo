const funcion = ()=>{
    let cuadrado = 90
    console.log(cuadrado)
}

const pi = 3.1416
let triangulo = 3
let cuadrado = 4
console.log(pi)

cuadrado = 2
triangulo = 5
console.log(cuadrado)
console.log(triangulo)
funcion()
console.log(cuadrado)

let nombre = "Pao"
console.log("Hola Mundo "+ nombre)

let miArray = [1, 2, 2.7, 3.124, "hola"]
console.log(miArray[3])
miArray[3] = 32
console.log(miArray[3])
let elemento_eliminado = miArray.pop()
console.log(elemento_eliminado)

miArray.map((elemento)=>{
    console.log(`Mi elememto es ${elemento}`)
})

let miBoleano = true
let miOtroBoleano = false 
if (miBoleano){
    console.log("mi boleano es verdadero")
} else{
    console.log("mi boleano es falso")
}
miBoleano? console.log("mi boleano es verdadero"): console.log("mi boleano es falso")

const mi_funcion = () =>{
    console.log(`Esta es mi funcion`)
}

let miObjet = {
    nombre: "Pao",
    edad: 24,
    escuela: "TESI",
    inscrito: true,
    materias: ["frond-End", "base de datos", "Fundamentos de investigación"],
    calificaciones: {
        frond_End: 70,
        bases_de_datos: 50,
        Fundamentos_de_Investigacion: 100 
    },
    Imprimir_calificaciones: (e) =>{
        console.log(`Mi calificacion es ${e}`)
    }
}
console.log(miObjet)
console.log(mi_funcion)
console.log(mi_funcion())