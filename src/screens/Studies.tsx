const estudios = [
  {
    periodo: "2018 — 2020",
    titulo: "Bachillerato de Ciencias y Tecnologías",
    centro: "Instituto de Educación Secundaria Pere Boïl",
    detalle:
      "Formación preuniversitaria en el itinerario de ciencias y tecnología.",
  },
  {
    periodo: "2020 — actualidad",
    titulo: "Grado en Ingeniería Informática",
    centro: "Universidad Politécnica de Valencia",
    detalle:
      "Especialidad en Ingeniería de Software. Actualmente cursando el último año.",
  },
];

export default function Studies() {
  return (
    <div className="pb-10">
      <header className="max-w-2xl">
        <h1 className="display text-4xl md:text-5xl">Estudios</h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">
          Mi trayectoria académica, desde el bachillerato tecnológico hasta el
          grado universitario.
        </p>
      </header>

      <ol className="mt-12">
        {estudios.map((estudio) => (
          <li
            key={estudio.titulo}
            className="grid gap-4 border-t border-rule py-8 last:border-b md:grid-cols-[180px_1fr] md:gap-10"
          >
            <div className="flex items-center gap-3 md:items-start md:pt-1">
              <span
                className="h-2.5 w-2.5 shrink-0 bg-signal"
                aria-hidden="true"
              />
              <span className="text-sm tabular-nums text-signal-dark">
                {estudio.periodo}
              </span>
            </div>

            <div>
              <h2 className="display text-2xl md:text-3xl">
                {estudio.titulo}
              </h2>
              <p className="mt-2 text-sm font-medium text-ink-soft">
                {estudio.centro}
              </p>
              <p className="mt-3 max-w-[62ch] text-sm leading-6 text-muted">
                {estudio.detalle}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
