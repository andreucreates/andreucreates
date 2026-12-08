import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Mensaje from "../models/Mensaje";
import {
  deleteMensajeById,
  getAllMensajes,
} from "../services/mensajesServices";
import { signOut } from "../services/authServices";
import { ApiError } from "../services/api";
import Spinner from "../components/Spinner";
import { Toaster, toast } from "react-hot-toast";

function formatFecha(fecha: string) {
  const date = new Date(fecha);

  if (Number.isNaN(date.getTime())) return fecha;

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v5M14 11v5" />
    </svg>
  );
}

export default function Buzon() {
  const [mensajes, setMensajes] = useState<Mensaje[] | null>(null);
  const [error, setError] = useState(false);
  const [mensajeAEliminar, setMensajeAEliminar] = useState<Mensaje | null>(
    null
  );
  const [eliminando, setEliminando] = useState(false);
  const cancelarRef = useRef<HTMLButtonElement>(null);
  const eliminandoRef = useRef(false);
  const navigate = useNavigate();

  useEffect(() => {
    getAllMensajes()
      .then(setMensajes)
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) {
          navigate("/signIn", { replace: true });
          return;
        }

        setError(true);
        setMensajes([]);
      });
  }, [navigate]);

  useEffect(() => {
    eliminandoRef.current = eliminando;
  }, [eliminando]);

  useEffect(() => {
    if (!mensajeAEliminar) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    cancelarRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !eliminandoRef.current) {
        setMensajeAEliminar(null);
      }
    }

    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [mensajeAEliminar]);

  const cerrarSesion = async () => {
    try {
      await signOut();
      navigate("/");
    } catch {
      toast.error("No se pudo cerrar la sesión. Inténtalo de nuevo.");
    }
  };

  const cerrarConfirmacion = () => {
    if (!eliminando) setMensajeAEliminar(null);
  };

  const confirmarEliminacion = async () => {
    if (!mensajeAEliminar || eliminando) return;

    setEliminando(true);

    try {
      await deleteMensajeById(mensajeAEliminar.id);

      setMensajes((actuales) =>
        actuales
          ? actuales.filter((mensaje) => mensaje.id !== mensajeAEliminar.id)
          : actuales
      );
      setMensajeAEliminar(null);
      toast.success("Mensaje eliminado.");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        navigate("/signIn", { replace: true });
        return;
      }

      toast.error(
        err instanceof Error
          ? err.message
          : "No se pudo eliminar el mensaje. Inténtalo de nuevo."
      );
    } finally {
      setEliminando(false);
    }
  };

  if (!mensajes) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-6xl px-6 py-6 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
          <Link
            to="/"
            className="flex items-center gap-3 text-sm font-semibold"
            aria-label="Volver al portfolio"
          >
            <span className="h-2.5 w-2.5 bg-signal" aria-hidden="true" />
            Andreu Aguado
          </Link>

          <div className="flex items-center gap-4 text-sm">
            <Link to="/" className="text-muted transition-colors hover:text-ink">
              Ver portfolio
            </Link>
            <button
              type="button"
              onClick={cerrarSesion}
              className="btn-ghost px-3 py-1.5 text-sm"
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        <header className="mt-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs text-signal-dark">Panel de administración</p>
            <h1 className="display mt-2 text-4xl md:text-5xl">Mensajes</h1>
          </div>
          <p className="chip">
            {mensajes.length}{" "}
            {mensajes.length === 1 ? "mensaje recibido" : "mensajes recibidos"}
          </p>
        </header>

        {error && (
          <p className="mt-6 border border-signal-dark bg-signal-soft px-4 py-3 text-sm">
            No se pudieron cargar los mensajes. Recarga la página para volver a
            intentarlo.
          </p>
        )}

        {mensajes.length === 0 ? (
          <div className="mt-10 border-t border-rule py-16 text-center">
            <p className="display text-2xl">Bandeja vacía</p>
            <p className="mt-3 text-sm text-muted">
              Los mensajes del formulario de contacto aparecerán aquí.
            </p>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-ink text-paper">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Nombre
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Correo
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Mensaje
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Fecha
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {mensajes.map((m) => (
                  <tr
                    key={m.id}
                    className="align-top odd:bg-paper even:bg-paper-2/60 transition-colors hover:bg-paper-3"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-medium">
                      {m.nombre}
                    </td>
                    <td className="px-4 py-3">
                      <a className="link" href={`mailto:${m.correo}`}>
                        {m.correo}
                      </a>
                    </td>
                    <td className="min-w-[24rem] px-4 py-3 leading-6 text-ink-soft">
                      {m.mensaje}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted">
                      {formatFecha(m.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setMensajeAEliminar(m)}
                        aria-label={`Eliminar el mensaje de ${m.nombre}`}
                        title="Eliminar mensaje"
                        className="inline-flex h-9 w-9 items-center justify-center border border-rule text-muted transition-colors hover:border-signal-dark hover:bg-signal-soft hover:text-signal-dark"
                      >
                        <TrashIcon />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {mensajeAEliminar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) cerrarConfirmacion();
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            aria-describedby="delete-desc"
            className="w-full max-w-md border border-ink bg-paper p-6 shadow-[6px_6px_0_0_#0d1a22] md:p-8"
          >
            <p className="text-xs text-signal-dark">Confirmar eliminación</p>
            <h2 id="delete-title" className="display mt-1 text-2xl">
              ¿Eliminar este mensaje?
            </h2>
            <p id="delete-desc" className="mt-3 text-sm leading-6 text-muted">
              Se borrará definitivamente el mensaje de{" "}
              <span className="font-semibold text-ink">
                {mensajeAEliminar.nombre}
              </span>{" "}
              ({mensajeAEliminar.correo}). Esta acción no se puede deshacer.
            </p>

            <blockquote className="mt-4 max-h-32 overflow-y-auto border border-rule bg-paper-2/60 px-4 py-3 text-sm leading-6 text-ink-soft">
              “{mensajeAEliminar.mensaje}”
            </blockquote>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                ref={cancelarRef}
                type="button"
                onClick={cerrarConfirmacion}
                disabled={eliminando}
                className="btn-ghost px-4 py-2 text-sm"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmarEliminacion}
                disabled={eliminando}
                className="btn-danger px-4 py-2 text-sm"
              >
                {eliminando ? "Eliminando…" : "Sí, eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            borderRadius: 0,
            border: "1px solid #0d1a22",
            background: "#0d1a22",
            color: "#edf1f2",
            fontSize: "14px",
          },
        }}
      />
    </div>
  );
}
