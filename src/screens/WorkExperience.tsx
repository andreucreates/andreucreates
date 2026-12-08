const responsabilidades = [
  "Mantenimiento y mejora de aplicaciones ASP.NET 4.0 Web Forms.",
  "Implementación de nuevas funcionalidades en C#.",
  "Resolución de incidencias y refactorización de código legado.",
  "Gestión de consultas SQL, stored procedures y tareas de optimización.",
  "Colaboración con el equipo en pruebas, depuración y despliegues.",
];

const tecnologias = [
  "ASP.NET 4.0 Web Forms",
  "Postman",
  "SoapUI",
  "SQL Server",
  "SSMS",
];

export default function WorkExperience() {
  return (
    <div className="pb-10">
      <header className="max-w-2xl">
        <h1 className="display text-4xl md:text-5xl">Experiencia</h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">
          Prácticas desarrollando y manteniendo aplicaciones corporativas en un
          entorno empresarial.
        </p>
      </header>

      <article className="mt-12 border-t border-ink">
        <div className="grid gap-8 py-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <div>
            <p className="text-sm font-medium text-signal-dark">
              Loterías y Apuestas del Estado
            </p>
            <h2 className="display mt-2 text-3xl md:text-4xl">
              Becario en mantenimiento de software
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-7 text-ink-soft">
              Participación activa en el desarrollo, mantenimiento y
              optimización de aplicaciones corporativas, trabajando tanto en
              frontend como en backend dentro de un entorno empresarial.
            </p>
          </div>

          <dl className="grid h-fit grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-1 md:border-l md:border-rule md:pl-8">
            <div>
              <dt className="text-xs text-muted">Periodo</dt>
              <dd className="mt-1 text-sm font-medium tabular-nums">may-oct, 2025</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Duración</dt>
              <dd className="mt-1 text-sm font-medium tabular-nums">
                Más de 500 horas
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Tipo</dt>
              <dd className="mt-1 text-sm font-medium">Prácticas</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Ámbito</dt>
              <dd className="mt-1 text-sm font-medium">Desarrollo web</dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-10 border-t border-rule py-8 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-base font-semibold">Responsabilidades</h3>
            <ul className="mt-5 space-y-3">
              {responsabilidades.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 text-ink-soft"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold">Tecnologías</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {tecnologias.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
