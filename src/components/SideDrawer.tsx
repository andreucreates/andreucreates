import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

type Props = {
  open: boolean;
  onClose: () => void;
  options: Array<{ label: string; href: string }>;
};

export default function SideDrawer({ open, onClose, options }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) onClose();
    // Cierra el panel al navegar a otra ruta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      document
        .querySelector<HTMLButtonElement>('button[aria-controls="side-menu"]')
        ?.focus();
    };
  }, [open]);

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      id="side-menu"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm transition-opacity duration-200 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <nav
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        className={`fixed left-0 top-0 z-50 flex h-full w-80 max-w-[85%] flex-col border-r border-ink bg-paper p-6 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className="h-2.5 w-2.5 bg-signal" aria-hidden="true" />
            Andreu Aguado
          </span>
          <button
            ref={closeRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-ink text-lg leading-none transition-colors hover:bg-ink hover:text-paper"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            ✕
          </button>
        </div>

        <ul className="mt-10 flex flex-col">
          {options.map((o) => (
            <li key={o.href} className="border-t border-rule last:border-b">
              <NavLink
                to={o.href}
                end={o.href === "/"}
                className={({ isActive }) =>
                  `group flex items-center justify-between gap-4 py-4 text-lg transition-colors ${
                    isActive
                      ? "font-semibold text-ink"
                      : "text-ink-soft hover:text-ink"
                  }`
                }
              >
                <span>{o.label}</span>
                <span
                  className="h-2.5 w-2.5 bg-transparent transition-colors group-hover:bg-rule"
                  aria-hidden="true"
                />
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-rule pt-6 text-sm">
          <p className="text-muted">Ingeniería de software</p>
          <a
            className="link mt-2 inline-block"
            href="mailto:aagupit@upv.edu.es?subject=Consulta%20desde%20tu%20web"
          >
            aagupit@upv.edu.es
          </a>
        </div>
      </nav>
    </div>
  );
}
