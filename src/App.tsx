import { Suspense, lazy, useEffect, useState } from "react";
import { NavLink, Route, Routes, Link, useLocation } from "react-router-dom";
import "./index.css";
import SideDrawer from "./components/SideDrawer";
import ContactForm from "./components/ContactForm";
import SignIn from "./screens/SignIn";
import RutaProtegida from "./components/RutaProtegida";

const Home = lazy(() => import("./screens/Home"));
const WorkExperience = lazy(() => import("./screens/WorkExperience"));
const Projects = lazy(() => import("./screens/Projects"));
const Tech = lazy(() => import("./screens/Tech"));
const Languages = lazy(() => import("./screens/Languages"));
const Studies = lazy(() => import("./screens/Studies"));
const Buzon = lazy(() => import("./screens/Buzon"));

const items = [
  { label: "Sobre mí", href: "/" },
  { label: "Experiencia", href: "/experiencia" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Tecnologías", href: "/tecnologias" },
  { label: "Idiomas", href: "/idiomas" },
  { label: "Estudios", href: "/estudios" },
];

const titles: Record<string, string> = {
  "/": "Sobre mí",
  "/experiencia": "Experiencia",
  "/proyectos": "Proyectos",
  "/tecnologias": "Tecnologías",
  "/idiomas": "Idiomas",
  "/estudios": "Estudios",
  "/signin": "Acceso privado",
  "/buzon": "Mensajes",
};

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [contactFormVisibility, setContactFormVisibility] = useState(false);
  const location = useLocation();
  const esBack =
    location.pathname.toLowerCase() === "/signin" ||
    location.pathname.toLowerCase() === "/buzon";

  useEffect(() => {
    const section = titles[location.pathname.toLowerCase()];
    document.title = section
      ? `${section} — Andreu Aguado Pitxer`
      : "Página no encontrada — Andreu Aguado Pitxer";
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Saltar al contenido
      </a>

      {!esBack && (
        <header className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 md:px-10">
            <Link
              to="/"
              className="flex items-center gap-3"
              aria-label="Inicio — Andreu Aguado Pitxer"
            >
              <span className="h-3 w-3 shrink-0 bg-signal" aria-hidden="true" />
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-tight">
                  Andreu Aguado
                </span>
                <span className="block text-[11px] text-muted">
                  Ingeniería de software
                </span>
              </span>
            </Link>

            <nav aria-label="Principal" className="hidden items-center gap-5 lg:flex">
              {items.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === "/"}
                  className={({ isActive }) =>
                    `border-b-2 py-1 text-sm transition-colors ${
                      isActive
                        ? "border-signal text-ink"
                        : "border-transparent text-muted hover:text-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-1">
              <a
                href="https://github.com/andreucreates"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perfil de GitHub de Andreu"
                className="flex h-10 w-10 items-center justify-center text-ink-soft transition-colors hover:bg-ink hover:text-paper"
              >
                <GithubIcon />
              </a>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls="side-menu"
                className="flex h-10 items-center gap-2 border border-ink px-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper lg:hidden"
              >
                <span className="flex w-4 flex-col gap-1" aria-hidden="true">
                  <span className="h-0.5 w-4 bg-current" />
                  <span className="h-0.5 w-4 bg-current" />
                </span>
                Menú
              </button>
            </div>
          </div>
        </header>
      )}

      <main
        id="contenido"
        className={`w-full flex-1 ${
          esBack
            ? ""
            : "mx-auto max-w-6xl px-6 pb-16 pt-10 md:px-10 md:pt-16"
        }`}
      >
        <Suspense
          fallback={
            <p className="py-24 text-center text-sm text-muted">Cargando…</p>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experiencia" element={<WorkExperience />} />
            <Route path="/proyectos" element={<Projects />} />
            <Route path="/tecnologias" element={<Tech />} />
            <Route path="/idiomas" element={<Languages />} />
            <Route path="/estudios" element={<Studies />} />
            <Route path="/signIn" element={<SignIn />} />
            <Route
              path="/buzon"
              element={
                <RutaProtegida>
                  <Buzon />
                </RutaProtegida>
              }
            />
            <Route
              path="*"
              element={
                <div className="mx-auto max-w-xl py-24">
                  <p className="text-sm text-signal-dark">Error 404</p>
                  <h1 className="display mt-3 text-4xl">Página no encontrada</h1>
                  <p className="mt-4 text-ink-soft">
                    La dirección que buscas no existe o ha cambiado de sitio.
                  </p>
                  <Link to="/" className="link mt-8 inline-block text-sm">
                    Volver al inicio
                  </Link>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <SideDrawer open={open} onClose={() => setOpen(false)} options={items} />

      {contactFormVisibility && (
        <ContactForm
          setContactFormVisibility={setContactFormVisibility}
        />
      )}

      {!esBack && (
        <footer className="border-t border-rule bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
            <div className="grid gap-10 md:grid-cols-[1.25fr_1fr] md:items-end">
              <div>
                <p className="max-w-sm text-sm leading-6 text-ink-soft">
                  ¿Buscas un desarrollador para tu equipo o tienes una idea en
                  marcha? Cuéntamelo.
                </p>
                <h2 className="display mt-4 text-5xl md:text-6xl">Hablemos.</h2>
              </div>
              <div className="flex flex-col items-start gap-4 md:items-end">
                <button
                  type="button"
                  id="contact-trigger"
                  className="btn"
                  onClick={() => setContactFormVisibility(true)}
                >
                  Escríbeme
                </button>
                <a
                  className="link text-sm"
                  href="mailto:aagupit@upv.edu.es?subject=Consulta%20desde%20tu%20web"
                >
                  aagupit@upv.edu.es
                </a>
                <a
                  className="text-sm text-muted transition-colors hover:text-ink"
                  href="https://github.com/andreucreates"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/andreucreates
                </a>
              </div>
            </div>
            <div className="mt-14 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-xs text-muted md:flex-row">
              <p>© {new Date().getFullYear()} Andreu Aguado Pitxer</p>
              <p>React · TypeScript · Tailwind CSS</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
