import Mensaje from "../models/Mensaje.js";
import HttpError from "../utils/httpError.js";

const NOMBRE_MAX = 120;
const CORREO_MAX = 254;
const MENSAJE_MAX = 5000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseId(value) {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "El id del mensaje no es válido.");
  }

  return id;
}

function leerTexto(value, campo, max) {
  if (typeof value !== "string") {
    throw new HttpError(400, `El campo ${campo} es obligatorio.`);
  }

  const texto = value.trim();

  if (!texto) {
    throw new HttpError(400, `El campo ${campo} es obligatorio.`);
  }

  if (texto.length > max) {
    throw new HttpError(
      400,
      `El campo ${campo} no puede superar ${max} caracteres.`
    );
  }

  return texto;
}

function leerCorreo(value) {
  const correo = leerTexto(value, "correo", CORREO_MAX).toLowerCase();

  if (!EMAIL_REGEX.test(correo)) {
    throw new HttpError(400, "El correo no tiene un formato válido.");
  }

  return correo;
}

function leerMensajeCompleto(body) {
  return {
    nombre: leerTexto(body?.nombre, "nombre", NOMBRE_MAX),
    correo: leerCorreo(body?.correo),
    mensaje: leerTexto(body?.mensaje, "mensaje", MENSAJE_MAX),
  };
}

function leerMensajeParcial(body) {
  const campos = {};

  if (body?.nombre !== undefined) {
    campos.nombre = leerTexto(body.nombre, "nombre", NOMBRE_MAX);
  }

  if (body?.correo !== undefined) {
    campos.correo = leerCorreo(body.correo);
  }

  if (body?.mensaje !== undefined) {
    campos.mensaje = leerTexto(body.mensaje, "mensaje", MENSAJE_MAX);
  }

  if (Object.keys(campos).length === 0) {
    throw new HttpError(
      400,
      "Indica al menos un campo válido: nombre, correo o mensaje."
    );
  }

  return campos;
}

export async function listarMensajes(req, res) {
  const mensajes = await Mensaje.findAll();

  res.json({ ok: true, data: mensajes });
}

export async function obtenerMensaje(req, res) {
  const id = parseId(req.params.id);
  const mensaje = await Mensaje.findById(id);

  if (!mensaje) {
    throw new HttpError(404, "Mensaje no encontrado.");
  }

  res.json({ ok: true, data: mensaje });
}

export async function crearMensaje(req, res) {
  const mensaje = await Mensaje.create(leerMensajeCompleto(req.body));

  res.status(201).json({ ok: true, data: mensaje });
}

export async function actualizarMensaje(req, res) {
  const id = parseId(req.params.id);
  const datos = leerMensajeCompleto(req.body);
  const mensaje = await Mensaje.update(id, datos);

  if (!mensaje) {
    throw new HttpError(404, "Mensaje no encontrado.");
  }

  res.json({ ok: true, data: mensaje });
}

export async function actualizarMensajeParcial(req, res) {
  const id = parseId(req.params.id);
  const datos = leerMensajeParcial(req.body);
  const mensaje = await Mensaje.updatePartial(id, datos);

  if (!mensaje) {
    throw new HttpError(404, "Mensaje no encontrado.");
  }

  res.json({ ok: true, data: mensaje });
}

export async function eliminarMensaje(req, res) {
  const id = parseId(req.params.id);
  const eliminado = await Mensaje.remove(id);

  if (!eliminado) {
    throw new HttpError(404, "Mensaje no encontrado.");
  }

  res.json({ ok: true, data: { id } });
}
