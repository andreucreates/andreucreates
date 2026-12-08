import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signIn } from "../services/authServices";
import toast, { Toaster } from "react-hot-toast";

export default function SignIn() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [cargando, setCargando] = useState(false);

  const trySignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCargando(true);

    try {
      const data = await signIn(correo, password);

      if (data.token) {
        navigate("/buzon");
      }
    } catch (e) {
      const message =
        e instanceof Error ? e.message : "Ha ocurrido un error";
      toast.error(message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="blueprint flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5 md:px-10">
        <Link
          to="/"
          className="flex items-center gap-3 text-sm font-semibold"
          aria-label="Volver al portfolio"
        >
          <span className="h-2.5 w-2.5 bg-signal" aria-hidden="true" />
          Andreu Aguado
        </Link>
        <Link to="/" className="link text-sm">
          Volver al portfolio
        </Link>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm border border-ink bg-paper p-7 shadow-[6px_6px_0_0_#0d1a22] md:p-8">
          <div className="flex items-center gap-4 border-b border-rule pb-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-sm font-bold text-paper">
              AC
            </span>
            <div>
              <p className="text-xs text-muted">Acceso privado</p>
              <h1 className="display text-2xl">Módulo administrativo</h1>
            </div>
          </div>

          <form onSubmit={trySignIn} className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="mail-input" className="text-sm font-medium">
                Correo
              </label>
              <input
                id="mail-input"
                type="email"
                autoComplete="email"
                placeholder="tu@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className="field"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-4">
                <label
                  htmlFor="password-input"
                  className="text-sm font-medium"
                >
                  Contraseña
                </label>
                <button
                  type="button"
                  onClick={() => setVisible((v) => !v)}
                  aria-pressed={visible}
                  className="text-xs text-muted underline underline-offset-2 transition-colors hover:text-ink"
                >
                  {visible ? "Ocultar" : "Mostrar"}
                </button>
              </div>
              <input
                id="password-input"
                type={visible ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field"
                required
              />
            </div>

            <button type="submit" className="btn mt-2 w-full" disabled={cargando}>
              {cargando ? "Entrando…" : "Iniciar sesión"}
            </button>
          </form>
        </div>
      </div>

      <Toaster
        position="top-left"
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
