import { Link } from "react-router-dom";

const ficha = [
  { label: "Perfil", value: "Ingeniería de software" },
  { label: "Enfoque", value: "Frontend y backend" },
  { label: "Formación", value: "Grado en Ing. Informática, UPV" },
  { label: "Idiomas", value: "Español, valenciano e inglés" },
  { label: "Estado", value: "Abierto a incorporarme" },
];

const secciones = [
  {
    title: "Experiencia",
    href: "/experiencia",
    text: "Prácticas de desarrollo y mantenimiento en Loterías y Apuestas del Estado.",
  },
  {
    title: "Proyectos",
    href: "/proyectos",
    text: "FichApp, Carbon Tracker, Ragazzi Finder y este mismo portfolio.",
  },
  {
    title: "Tecnologías",
    href: "/tecnologias",
    text: "Lenguajes, frameworks, datos y herramientas con las que trabajo.",
  },
  {
    title: "Idiomas",
    href: "/idiomas",
    text: "Niveles de español, valenciano e inglés por competencia.",
  },
  {
    title: "Estudios",
    href: "/estudios",
    text: "Bachillerato tecnológico y Grado en Ingeniería Informática en la UPV.",
  },
];

export default function Home() {
  return (
    <div className="pb-10">
      <section className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-14">
        <div>
          <h1 className="display reveal text-[2.65rem] sm:text-6xl lg:text-7xl">
            Aplicaciones web y móviles, de la interfaz a la base de datos.
          </h1>

          <p className="reveal reveal-delay-1 mt-7 max-w-xl text-lg leading-8 text-ink-soft">
            Soy{" "}
            <strong className="font-semibold text-ink">
              Andreu Aguado Pitxer
            </strong>
            , estudiante de último curso de Ingeniería Informática,
            especializado en Ingeniería de Software. Busco mi primer rol como
            desarrollador.
          </p>

          <div className="reveal reveal-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <Link to="/proyectos" className="btn">
              Ver proyectos
            </Link>
            <a
              href="mailto:aagupit@upv.edu.es?subject=Consulta%20desde%20tu%20web"
              className="btn-ghost"
            >
              Contactar
            </a>
          </div>
        </div>

        <aside className="reveal reveal-delay-1 blueprint border border-rule p-6 md:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-ink/20 pb-4">
            <h2 className="text-sm font-semibold">Ficha rápida</h2>
            <span className="h-2.5 w-2.5 bg-signal" aria-hidden="true" />
          </div>
          <dl className="divide-y divide-ink/10">
            {ficha.map((fila) => (
              <div
                key={fila.label}
                className="flex items-baseline justify-between gap-6 py-3.5 text-sm"
              >
                <dt className="shrink-0 text-muted">{fila.label}</dt>
                <dd className="text-right font-medium">{fila.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="mt-20 border-t border-rule pt-10 md:mt-24">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="display text-3xl md:text-4xl">Sobre mí</h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Ingeniería Informática · Especialidad en Ingeniería de Software
            </p>
          </div>

          <div className="max-w-[68ch] space-y-5 text-base leading-7 text-ink-soft">
            <p>
              Mi perfil está orientado al desarrollo de aplicaciones, tanto
              frontend como backend, ámbitos en los que he adquirido
              experiencia a través de proyectos personales y de mi experiencia
              profesional.
            </p>
            <p>
              Actualmente busco incorporarme profesionalmente como desarrollador
              de software, con especial interés en seguir creciendo en el diseño
              y desarrollo de aplicaciones, afrontar nuevos retos técnicos y
              participar en proyectos en los que pueda continuar ampliando mis
              conocimientos.
            </p>
            <p>
              En esta web puedes conocer algunos de los proyectos que he
              desarrollado, las tecnologías con las que trabajo, mi formación y
              experiencia profesional, así como mi manera de entender el
              desarrollo de software.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-rule pt-10 md:mt-24">
        <div className="flex items-end justify-between gap-6">
          <h2 className="display text-3xl md:text-4xl">
            Recorre el portfolio
          </h2>
          <p className="hidden text-sm text-muted sm:block">
            Cinco secciones, sin rodeos.
          </p>
        </div>

        <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
          {secciones.map((seccion) => (
            <li key={seccion.href} className="border-t border-rule">
              <Link
                to={seccion.href}
                className="group flex items-start justify-between gap-6 py-5"
              >
                <span>
                  <span className="block text-base font-semibold transition-colors group-hover:text-signal-dark">
                    {seccion.title}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-muted">
                    {seccion.text}
                  </span>
                </span>
                <span
                  className="mt-1 h-2.5 w-2.5 shrink-0 bg-rule transition-colors group-hover:bg-signal"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
