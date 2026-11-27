import console from "node:console"

// eslint-disable-next-line no-useless-assignment
let edad:number = 20
edad = 50
console.log(edad)

const nombre:string = 'Manolo'
console.log(nombre)

const numeros: number[]=[1,2,3,4,5]
console.log(numeros)

const nombres: string[] = ['Adrian','Manolo','Angel']
console.log(nombres)

const variantes:[string,boolean, number] = ['Manolo',true,20]
console.log(variantes)

const valor :any = "esto es una frase"

console.log(valor)

const valorDesconocido : unknown = 20
console.log(valorDesconocido)

function suma(a:number,b:number) :number{
    return a+b
}
suma(20,10)

function saludar():void{
    console.log("Hola")

}
saludar()

// function error(mensaje:string):never{
// throw new Error(mensaje)
// }
 // error("Esto es un error")

const nulo :null = null
const indefinido :undefined = undefined

console.log(nulo)
console.log(indefinido)

const altura = 180  //Inferencia de tipos, altura ya es de tipo number
console.log(altura)

function resta(a:number,b:number){
    return a-b
}
resta(20,10)


const clavePrimaria : number|string = "Ad1234"
console.log(clavePrimaria)

const estadoCivil : "casado"|"soltero"| "viudo" = "soltero"
console.log(estadoCivil)

function saludar2 (nombre:string, apodo?:string){
    if(apodo){
        return `Hola ${nombre} (${apodo})`

    }else{
        return `Hola${nombre}`
    }
}

saludar2("Dionisio","Diony")

function isEven(number:number){
    return number%2 ===0
}
isEven(6)

function combinar (a:number, b:number):number
function combinar (a:string, b:string):string

//eslint-disable-next-line @typescript-eslint/no-explicit-any
function combinar (a:any, b:any){
    if(typeof a==="number"){
        return a+b
    }
    if(typeof a === "string"){
        return a+b
    }
}
combinar (3,4)
combinar("a","b")

const Persona :{nombre:string, edad:number, genero?:"masculino"|"femenino"} = {
    nombre: "Juan",
    edad:20,
    genero:"masculino"
}

console.log(Persona)


interface Mascota{
    nombre:string,
    edad:number,
    especie: "Perro"| "Lobo"| "Perrolobo",
    raza?:string,
    saltar (centimetros:number):void
}

const mascota : Mascota={
    nombre: "Pipo",
    edad:7,
    especie: "Perrolobo",
    raza:"Checoeslovaco",
    saltar: (centimetros) => console.log("Salto muy alto "+centimetros)//function saltar{console.log("Salto muy alto")}
}

console.log(mascota)
mascota.saltar(100)

class Moto{
    cilindrada :number
    marca :string
    constructor(){
        this.cilindrada = 125
        this.marca = marca
    }
}
const miMoto = new Moto("Honda")
console.log(miMoto)

interface Usuario{
    nombre: string,
    edad: number
}

interface Empleado{
    salario: number,
    puesto: string
}

type UsuarioEmplado = Usuario & Empleado

const jose: UsuarioEmplado = {
    nombre: "jose",
    edad: 20,
    salario: 2000,
    puesto: "Admin"
}

console.log(jose)

interface Personal{
    id:number,
    nombre: string,
    edad: number
}

const personahospital: Partial<Personal>={
    nombre: "Maria",
    edad: 30
}

personahospital.nombre="Mary"

console.log(personahospital)

const personahosputsal: Readonly<Personal>={
    id: 2,
    nombre: "jose",
    edad: 30
}

console.log(personahosputsal)

const personahospital3: Pick<Personal, "nombre">={
    nombre: "antonio"
}
console.log(personahospital3)

const personahospital4: Omit<Personal, "edad">={
    id: 5,
    nombre: "si"
}

console.log(personahospital4)


interface producto{
     nombre: string,
    precio: number,
    direccion:{
        ciudad: string
    }
}

const producto = {
    nombre: "Ratón",
    precio: 30,
    direccion:{
        ciudad: "vigo"
    }
}
if(producto.direccion)
    {console.log(producto.direccion.ciudad)}
else{console.log("nigga")}

console.log(producto.direccion?.ciudad)

// ?? <---- nullish coalescing

let apellido = null
if (apellido === null){
    console.log("tu apelludo es rahhhh")
} else {
    console.log("tu apelludo es " + apellido)
}

console.log("tu apellido es "+ (apellido ?? "anonimo"))

interface Alumnado{
    nombre: string,
    apellidos: string,
    notasmedias: [number, number, number],
    direccion?:{
        ciudad:string,
        calle:string,
        estado: string

    },
    rol: "admin" | "user"
}

const alumnomanuel: Alumnado={
    nombre:"manuel",
    notasmedias: [8, 9, 7],
    rol: "admin",
    apellidos: "ruiz"
}
  


console.log(alumnomanuel.direccion?.calle ?? "Desconocido")

const [nota1, nota2, nota3] = alumnomanuel.notasmedias

console.log(nota1, nota2, nota3)