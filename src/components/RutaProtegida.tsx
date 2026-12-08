import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getUser, type AuthUser } from "../services/authServices";
import Spinner from "./Spinner";

export default function RutaProtegida({
  children,
}: {
  children: React.ReactNode;
}) {
  const [usuario, setUsuario] = useState<AuthUser | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    getUser().then((u) => {
      setUsuario(u);
      setCargando(false);
    });
  }, []);

  if (cargando) return <Spinner />;
  if (!usuario) return <Navigate to="/signIn" replace />;

  return children;
}
