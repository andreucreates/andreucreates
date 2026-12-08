import React, { useEffect, useRef, useState } from "react";
import { createMensaje } from "../services/mensajesServices.js";
import { Toaster, toast } from "react-hot-toast";

type ContactFormProps = {
  setContactFormVisibility: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function ContactForm({
  setContactFormVisibility,
}: ContactFormProps) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const nombreRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = () => setContactFormVisibility(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nombreRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setContactFormVisibility(false);
        return;
      }

      if (e.key === "Tab" && dialog) {
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input, textarea, select'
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
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      document.getElementById("contact-trigger")?.focus();
    };
  }, [setContactFormVisibility]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (nombre.trim() === "" || correo.trim() === "" || mensaje.trim() === "") {
      toast.error("Rellena los tres campos para poder enviar el mensaje.");
      return;
    }

    setEnviando(true);
    const payload = {
      nombre: nombre.trim(),
      correo: correo.trim(),
      mensaje: mensaje.trim(),
    };

    try {
      await createMensaje(payload);

      setEnviado(true);
      setNombre("");
      setCorreo("");
      setMensaje("");

      setTimeout(() => setEnviado(false), 4000);
    } catch (err: unknown) {
      console.error("Error guardando el mensaje", err);
      toast.error("No se pudo enviar el mensaje. Inténtalo de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="w-full max-w-md border border-ink bg-paper p-6 shadow-[6px_6px_0_0_#0d1a22] md:p-8"
      >
        <div className="mb-1 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-signal-dark">Contacto directo</p>
            <h2 id="contact-title" className="display mt-1 text-2xl">
              Hablemos.
            </h2>
          </div>
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink text-sm leading-none transition-colors hover:bg-ink hover:text-paper"
            onClick={close}
            aria-label="Cerrar formulario de contacto"
          >
            ✕
          </button>
        </div>

        <p className="mt-3 text-sm leading-6 text-muted">
          Cuéntame qué necesitas y te responderé lo antes posible.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name-input" className="text-sm font-medium">
              Nombre
            </label>
            <input
              ref={nombreRef}
              id="name-input"
              name="nombre"
              placeholder="Tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="field"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="mail-input" className="text-sm font-medium">
              Correo electrónico
            </label>
            <input
              id="mail-input"
              name="correo"
              type="email"
              placeholder="tu@correo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              className="field"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message-input" className="text-sm font-medium">
              Mensaje
            </label>
            <textarea
              id="message-input"
              name="mensaje"
              placeholder="Escribe tu mensaje"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              rows={5}
              className="field resize-y"
              required
            />
          </div>

          <button
            type="submit"
            className="btn mt-1 w-full"
            disabled={enviando}
          >
            {enviando ? "Enviando…" : "Enviar mensaje"}
          </button>

          {enviado && (
            <p className="text-sm text-emerald-700" role="status">
              Mensaje enviado. Gracias por escribir.
            </p>
          )}
        </form>
      </div>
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
