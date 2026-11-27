type Beneficio = {
  titulo: string
  descripcion: string
}

type PaginaPartidoProps = {
  nombre: string
  color: string
  descripcion: string
  beneficios: Beneficio[]
  fuente: string
  urlFuente: string
}

export default function PaginaPartido({
  nombre,
  color,
  descripcion,
  beneficios,
  fuente,
  urlFuente,
}: PaginaPartidoProps) {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-12 text-left">
      <h1 style={{ color }} className="text-center">{nombre}</h1>
      <p className="mb-8 text-center">{descripcion}</p>

      <h2 className="mb-4">Propuestas y posibles beneficios</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {beneficios.map((beneficio) => (
          <article
            key={beneficio.titulo}
            className="rounded-xl border border-gray-300 p-5"
          >
            <h2 className="mb-2">{beneficio.titulo}</h2>
            <p>{beneficio.descripcion}</p>
          </article>
        ))}
      </div>

      <p className="mt-8 text-sm">
        Resumen informativo basado en propuestas públicas.{' '}
        <a className="underline" href={urlFuente} target="_blank" rel="noreferrer">
          Consultar fuente: {fuente}
        </a>
      </p>
    </main>
  )
}
