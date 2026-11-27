import PaginaPartido from './PaginaPartido'

export default function PSOE() {
  return (
    <PaginaPartido
      nombre="PSOE"
      color="#d20a0a"
      descripcion="Partido Socialista Obrero Español: programa orientado a la protección social y los servicios públicos."
      beneficios={[
        { titulo: 'Pensiones', descripcion: 'Revalorización conforme al IPC y mejora de algunas pensiones mínimas.' },
        { titulo: 'Empleo', descripcion: 'Subidas del salario mínimo interprofesional y reforma de las relaciones laborales.' },
        { titulo: 'Familias', descripcion: 'Ayudas de conciliación, ampliación de permisos y apoyo a la crianza.' },
        { titulo: 'Servicios públicos', descripcion: 'Más inversión en sanidad, educación, vivienda pública y transición ecológica.' },
      ]}
      fuente="Programa electoral del PSOE"
      urlFuente="https://www.psoe.es/"
    />
  )
}
