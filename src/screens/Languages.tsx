import { useState } from "react";

type Skill = "escribir" | "leer" | "hablar" | "escuchar";
type Nivel = 0 | 25 | 50 | 75 | 80 | 85 | 90 | 100;

type Idioma = {
  nombre: string;
  nivelGeneral: "Básico" | "Intermedio" | "Avanzado" | "Nativo";
  skills: Record<Skill, Nivel>;
};

const idiomas: Idioma[] = [
  {
    nombre: "Español",
    nivelGeneral: "Nativo",
    skills: { escribir: 100, leer: 100, hablar: 100, escuchar: 100 },
  },
  {
    nombre: "Inglés",
    nivelGeneral: "Avanzado",
    skills: { escribir: 85, leer: 90, hablar: 80, escuchar: 100 },
  },
  {
    nombre: "Valenciano",
    nivelGeneral: "Nativo",
    skills: { escribir: 100, leer: 100, hablar: 100, escuchar: 100 },
  },
];

function SkillMeter({ label, value }: { label: string; value: number }) {
  return (
    <li className="grid grid-cols-[7.5rem_1fr_2.75rem] items-center gap-3">
      <span className="text-sm text-ink-soft">{label}</span>
      <progress
        value={value}
        max={100}
        aria-label={`${label}: ${value}%`}
        className="progress-bar h-2 w-full"
      />
      <span className="text-right text-xs tabular-nums text-muted">
        {value}%
      </span>
    </li>
  );
}

export default function Languages() {
  const [abiertos, setAbiertos] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setAbiertos((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  };

  return (
    <div className="pb-10">
      <header className="max-w-2xl">
        <h1 className="display text-4xl md:text-5xl">Idiomas</h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">
          Niveles por competencia. Abre cada idioma para ver el detalle de
          escritura, lectura, expresión oral y comprensión auditiva.
        </p>
      </header>

      <ul className="mt-12">
        {idiomas.map((idioma, i) => {
          const isOpen = abiertos.has(i);
          const panelId = `idioma-panel-${i}`;

          return (
            <li key={idioma.nombre} className="border-t border-rule last:border-b">
              <h2>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="display text-2xl md:text-3xl">
                      {idioma.nombre}
                    </span>
                    <span className="text-sm text-signal-dark">
                      {idioma.nivelGeneral}
                    </span>
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink text-lg leading-none transition-colors group-hover:bg-ink group-hover:text-paper"
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h2>

              {isOpen && (
                <ul
                  id={panelId}
                  className="grid gap-3 pb-7 sm:grid-cols-2 sm:gap-x-12"
                >
                  <SkillMeter
                    label="Expresión escrita"
                    value={idioma.skills.escribir}
                  />
                  <SkillMeter
                    label="Comprensión lectora"
                    value={idioma.skills.leer}
                  />
                  <SkillMeter
                    label="Expresión oral"
                    value={idioma.skills.hablar}
                  />
                  <SkillMeter
                    label="Comprensión auditiva"
                    value={idioma.skills.escuchar}
                  />
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
