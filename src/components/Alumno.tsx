interface Alumnoprops{
    nombre:string,
    edad: number
}
function Alumno({nombre, edad}:Alumnoprops){

    return <div>
        <h2>Soy un alumno</h2>
        <p>Mi nombre es {nombre}</p>
        <p>Mi edad es {edad} años</p>
        <p>JIJIJIJA</p>
    </div>
}

export default Alumno