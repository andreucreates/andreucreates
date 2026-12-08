import { apiFetch, clearToken, getToken, setToken } from "./api";

export type AuthUser = {
  id: number;
  correo: string;
  rol: string;
};

export async function signIn(correo: string, password: string) {
  const data = await apiFetch<{ token: string; usuario: AuthUser }>(
    "/api/auth/login",
    {
      method: "POST",
      body: JSON.stringify({
        correo: correo.trim(),
        password,
      }),
    }
  );

  setToken(data.token);

  return data;
}

export async function signOut(): Promise<void> {
  clearToken();
}

export async function getUser(): Promise<AuthUser | null> {
  if (!getToken()) return null;

  try {
    return await apiFetch<AuthUser>("/api/auth/me");
  } catch {
    clearToken();
    return null;
  }
}

export async function getUserId(): Promise<number | null> {
  const usuario = await getUser();

  return usuario?.id ?? null;
}
