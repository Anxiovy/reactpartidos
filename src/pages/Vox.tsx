import PaginaPartido from './PaginaPartido'

export default function Vox() {
  return (
    <PaginaPartido
      nombre="Vox"
      color="#2f9b45"
      descripcion="Vox: programa orientado a la baja fiscalidad, la defensa de la familia y una administración limitada."
      beneficios={[
        { titulo: 'Impuestos', descripcion: 'Propuesta de rebajas fiscales, incluida una cuota única del IRPF y reducción de cotizaciones.' },
        { titulo: 'Familias', descripcion: 'Apoyo económico a madres y familias numerosas mediante deducciones y ayudas.' },
        { titulo: 'Hipotecas', descripcion: 'Propuestas para reducir costes financieros y facilitar el acceso a la vivienda.' },
        { titulo: 'Servicios públicos', descripcion: 'Mayor control de gasto público y refuerzo de seguridad y justicia.' },
      ]}
      fuente="Programa electoral de Vox"
      urlFuente="https://www.voxespana.es/"
    />
  )
}
