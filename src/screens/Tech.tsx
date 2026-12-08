const grupos = [
  {
    title: "Lenguajes",
    items: [
      "Java",
      "JavaScript",
      "TypeScript",
      "C++",
      "C#",
    ],
  },
  {
    title: "Frameworks y librerías",
    items: [
      "React",
      "React Native",
      "ASP.NET 4.0 Web Forms",
      "Node.js/Express",
    ],
  },
  {
    title: "Bases de datos",
    items: ["SQL Server", "PostgreSQL", "Turso/SQLite"],
  },
  {
    title: "APIs e intercambio",
    items: ["REST", "JSON", "XML", "SOAP"],
  },
  {
    title: "Marcado y estilos",
    items: ["HTML", "CSS"],
  },
  {
    title: "Herramientas",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "SoapUI",
      "VS Code",
      "OpenCode",
      "SSMS",
    ],
  },
];

export default function Tech() {
  return (
    <div className="pb-10">
      <header className="max-w-2xl">
        <h1 className="display text-4xl md:text-5xl">Tecnologías</h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">
          Herramientas con las que he trabajado en proyectos personales y
          profesionales, de la interfaz al servidor.
        </p>
      </header>

      <div className="mt-12 grid gap-x-12 md:grid-cols-2">
        {grupos.map((grupo) => (
          <section key={grupo.title} className="border-t border-rule py-7">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-signal" aria-hidden="true" />
              <h2 className="text-sm font-semibold">{grupo.title}</h2>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {grupo.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
