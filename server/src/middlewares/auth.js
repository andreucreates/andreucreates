import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import HttpError from "../utils/httpError.js";

function getBearerToken(req) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) return null;

  return token;
}

function verifyToken(req) {
  const token = getBearerToken(req);

  if (!token) {
    throw new HttpError(401, "No autenticado.");
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);

    return {
      id: Number(payload.sub),
      correo: payload.correo,
      rol: payload.rol,
    };
  } catch {
    throw new HttpError(401, "Sesión no válida o caducada.");
  }
}

export function requiereAuth(req, res, next) {
  try {
    req.usuario = verifyToken(req);
    next();
  } catch (error) {
    next(error);
  }
}

export function requiereAdmin(req, res, next) {
  try {
    const usuario = verifyToken(req);

    if (usuario.rol !== "admin") {
      throw new HttpError(403, "No tienes permisos de administrador.");
    }

    req.usuario = usuario;
    next();
  } catch (error) {
    next(error);
  }
}
