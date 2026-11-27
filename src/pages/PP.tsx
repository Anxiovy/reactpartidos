import PaginaPartido from './PaginaPartido'

export default function PP() {
  return (
    <PaginaPartido
      nombre="Partido Popular"
      color="#1466b3"
      descripcion="Partido Popular: programa centrado en gestión pública, bajada de cargas fiscales y apoyo a empresas."
      beneficios={[
        { titulo: 'Fiscalidad', descripcion: 'Reducción o simplificación de impuestos propuesta para familias y empresas.' },
        { titulo: 'Emprendimiento', descripcion: 'Apoyo a autónomos y pequeñas empresas mediante menos burocracia.' },
        { titulo: 'Vivienda', descripcion: 'Incentivos fiscales para el alquiler y medidas para aumentar la oferta residencial.' },
        { titulo: 'Servicios públicos', descripcion: 'Defensa de la sanidad y educación públicas con mayor autonomía territorial.' },
      ]}
      fuente="Programa electoral del PP"
      urlFuente="https://www.pp.es/"
    />
  )
}
