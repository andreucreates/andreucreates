type Proyecto = {
  title: string;
  tipo: string;
  stack: string[];
  parrafos: string[];
};

const destacado: Proyecto = {
  title: "FichApp",
  tipo: "Aplicación web",
  stack: ["React", "Turso", "PostgreSQL", "Leaflet", "OpenStreetMap", "Node.js", "Express"],
  parrafos: [
    "FichApp es una aplicación web orientada a la gestión y registro de la jornada laboral, diseñada para facilitar tanto a trabajadores como a empleadores el control de horarios, fichajes y organización del trabajo. La aplicación adapta sus funcionalidades según el rol de cada usuario, ofreciendo herramientas específicas para la gestión de empleados y para el seguimiento individual de la jornada.",
    "El proyecto ha sido desarrollado con React y utiliza Supabase como plataforma para la autenticación de usuarios y la gestión de la base de datos PostgreSQL. La aplicación permite registrar fichajes con hora y geolocalización, gestionar puestos de trabajo, horarios, días laborables y festivos, asignar o desasignar trabajadores y consultar el historial de actividad. Además, incorpora Leaflet y OpenStreetMap para la gestión y visualización de ubicaciones.",
    "FichApp cuenta también con un sistema de notificaciones e informes mensuales automáticos, pensado para facilitar el seguimiento de la jornada y detectar posibles incidencias. Su arquitectura está organizada mediante componentes, servicios, repositorios y modelos de dominio, buscando mantener una estructura modular, clara y fácilmente ampliable.",
    "Este proyecto me ha permitido trabajar de forma práctica en el desarrollo de una aplicación web completa, abordando aspectos como la autenticación, gestión de datos, geolocalización, diseño de interfaces y organización de la lógica de negocio, además de profundizar en el diseño y mantenimiento de una arquitectura de software estructurada.",
  ],
};

const proyectos: Proyecto[] = [
  {
    title: "Real State",
    tipo: "Plataforma web inmobiliaria",
    stack: [
      "React",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Turso/SQLite",
      "Cloudflare R2",
    ],
    parrafos: [
      "Real State es una web corporativa para una agencia inmobiliaria, diseñada para presentar sus servicios y canalizar el contacto con potenciales clientes. La plataforma reúne secciones de compra, venta, alquiler, inversión, obra nueva, Airbnb, valoración y contacto, además de un área de acceso para usuarios registrados.",
      "El frontend está construido con React y Vite, con enrutado mediante React Router y una estructura modular basada en layouts y pantallas. La interfaz utiliza Tailwind CSS y una identidad visual propia, con tipografías Fraunces y DM Sans para transmitir una imagen profesional y cercana. El proyecto incorpora además una API en Node.js/Express con arquitectura MVC, persistencia en Turso/SQLite, validación con Zod y autenticación mediante sesiones opacas con cookies seguras y contraseñas hasheadas con Argon2.",
      "La aplicación integra funcionalidades reales como registro e inicio de sesión, verificación de correo, envío de formularios de contacto y solicitudes de valoración, protección de rutas de administración y gestión de archivos en Cloudflare R2 mediante URLs firmadas. Es un proyecto en evolución, con la base técnica y el flujo principal ya implementados y con margen para completar las pantallas de catálogo y ampliar la gestión de inmuebles desde el back-office.",
    ],
  },
  {
    title: "Portfolio personal",
    tipo: "Sitio web",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    parrafos: [
      "Este sitio web ha sido desarrollado como una plataforma personal para mostrar mi trabajo, mis proyectos y mi trayectoria académica y profesional. Además de funcionar como blog, actúa como portfolio técnico donde presento las tecnologías que domino, mis habilidades lingüísticas, mi experiencia laboral y mis intereses dentro del desarrollo de software.",
      "El proyecto ha sido construido utilizando React y TypeScript, con un diseño modular propio basado en componentes reutilizables y estilos personalizados. La estructura de la web está organizada en distintas secciones —inicio, proyectos, estudios, experiencia, idiomas y más— con el objetivo de ofrecer una navegación clara, moderna y coherente.",
      "Este blog es un proyecto en continuo crecimiento, en el que sigo incorporando nuevas funcionalidades, mejorando el diseño y utilizando tecnologías que domino o que estoy aprendiendo. Representa tanto mi evolución como desarrollador como mi interés en crear herramientas útiles, bien estructuradas y visualmente atractivas.",
    ],
  }
];

export default function Projects() {
  return (
    <div className="pb-10">
      <header className="max-w-2xl">
        <h1 className="display text-4xl md:text-5xl">Proyectos</h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">
          Aplicaciones que he diseñado y desarrollado de principio a fin, desde
          la interfaz hasta la lógica de negocio y los datos.
        </p>
      </header>

      <article className="mt-12 border-t border-ink pt-8">
        <div className="grid gap-6 md:grid-cols-[1fr_240px] md:gap-12">
          <div>
            <h2 className="display text-4xl md:text-5xl">{destacado.title}</h2>
            <p className="mt-2 text-sm text-muted">{destacado.tipo}</p>
          </div>
          <div className="md:border-l md:border-rule md:pl-6">
            <h3 className="text-xs text-muted">Stack</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {destacado.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 max-w-[70ch] space-y-4 text-base leading-7 text-ink-soft">
          {destacado.parrafos.map((parrafo) => (
            <p key={parrafo.slice(0, 40)}>{parrafo}</p>
          ))}
        </div>
      </article>

      <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2">
        {proyectos.map((proyecto) => (
          <article
            key={proyecto.title}
            className="border-t border-rule pt-6"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="display text-2xl md:text-3xl">
                {proyecto.title}
              </h2>
              <span className="shrink-0 text-xs text-muted">
                {proyecto.tipo}
              </span>
            </div>

            <ul className="mt-3 flex flex-wrap gap-2">
              {proyecto.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-3 text-sm leading-6 text-ink-soft">
              {proyecto.parrafos.map((parrafo) => (
                <p key={parrafo.slice(0, 40)}>{parrafo}</p>
              ))}
            </div>
          </article>
        ))}

        <div className="flex flex-col justify-between border-t border-rule pt-6">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="h-2.5 w-2.5 shrink-0 bg-signal"
                aria-hidden="true"
              />
              <h2 className="display text-2xl md:text-3xl">¿El siguiente?</h2>
            </div>
            <p className="mt-4 max-w-[40ch] text-sm leading-6 text-ink-soft">
              Estoy buscando un equipo donde seguir construyendo producto y
              aprender. Si tienes un proyecto o una vacante, hablemos.
            </p>
          </div>
          <a
            className="link mt-6 inline-block self-start text-sm"
            href="mailto:aagupit@upv.edu.es?subject=Consulta%20desde%20tu%20web"
          >
            Escríbeme
          </a>
        </div>
      </div>
    </div>
  );
}
