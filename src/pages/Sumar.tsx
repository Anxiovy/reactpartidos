import PaginaPartido from './PaginaPartido'

export default function Sumar() {
  return (
    <PaginaPartido
      nombre="Sumar"
      color="#e4007c"
      descripcion="Sumar: programa orientado a ampliar derechos sociales, reducir desigualdades y reforzar el Estado del bienestar."
      beneficios={[
        { titulo: 'Trabajo', descripcion: 'Reducción de jornada, protección laboral y mejora de los salarios.' },
        { titulo: 'Vivienda', descripcion: 'Control de alquileres y ampliación de vivienda pública y protegida.' },
        { titulo: 'Cuidados', descripcion: 'Más cobertura pública de cuidados infantiles y atención a personas dependientes.' },
        { titulo: 'Igualdad', descripcion: 'Medidas contra la desigualdad salarial y políticas de igualdad social y territorial.' },
      ]}
      fuente="Programa electoral de Sumar"
      urlFuente="https://sumar.es/"
    />
  )
}
