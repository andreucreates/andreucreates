import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import Usuario from "../models/Usuario.js";
import HttpError from "../utils/httpError.js";

export async function login(req, res) {
  const correo =
    typeof req.body?.correo === "string"
      ? req.body.correo.trim().toLowerCase()
      : "";
  const password =
    typeof req.body?.password === "string" ? req.body.password : "";

  if (!correo || !password) {
    throw new HttpError(400, "Introduce correo y contraseña.");
  }

  const usuario = await Usuario.findByCorreo(correo);
  const passwordValida = usuario
    ? await bcrypt.compare(password, usuario.password_hash)
    : false;

  if (!passwordValida) {
    throw new HttpError(401, "Correo o contraseña incorrectos.");
  }

  const token = jwt.sign(
    {
      sub: String(usuario.id),
      correo: usuario.correo,
      rol: usuario.rol,
    },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );

  res.json({
    ok: true,
    data: {
      token,
      usuario: Usuario.toPublic(usuario),
    },
  });
}

export async function me(req, res) {
  const usuario = await Usuario.findById(req.usuario.id);

  if (!usuario) {
    throw new HttpError(401, "La cuenta ya no existe.");
  }

  res.json({ ok: true, data: Usuario.toPublic(usuario) });
}
