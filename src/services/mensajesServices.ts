import Mensaje, { type MensajeApi } from "../models/Mensaje";
import { apiFetch } from "./api";

export type MensajeInsert = {
  nombre: string;
  correo: string;
  mensaje: string;
};

export type MensajeUpdate = Partial<MensajeInsert>;

export async function createMensaje(payload: MensajeInsert): Promise<Mensaje> {
  const data = await apiFetch<MensajeApi>("/api/mensajes", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return Mensaje.fromApi(data);
}

export async function getAllMensajes(): Promise<Mensaje[]> {
  const data = await apiFetch<MensajeApi[]>("/api/mensajes");

  return data.map(Mensaje.fromApi);
}

export async function getMensajeById(id: number): Promise<Mensaje | null> {
  const data = await apiFetch<MensajeApi | null>(`/api/mensajes/${id}`);

  return data ? Mensaje.fromApi(data) : null;
}

export async function updateMensaje(
  id: number,
  payload: MensajeUpdate
): Promise<Mensaje> {
  const data = await apiFetch<MensajeApi>(`/api/mensajes/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  return Mensaje.fromApi(data);
}

export async function deleteMensajeById(id: number): Promise<boolean> {
  await apiFetch<{ id: number }>(`/api/mensajes/${id}`, {
    method: "DELETE",
  });

  return true;
}
