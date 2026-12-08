import bcrypt from "bcryptjs";
import { db, initDb } from "../config/db.js";
import { env } from "../config/env.js";
import Usuario from "../models/Usuario.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function seedAdmin() {
  const correo = env.ADMIN_EMAIL;
  const password = env.ADMIN_PASSWORD;

  if (!correo || !password) {
    throw new Error(
      "Define ADMIN_EMAIL y ADMIN_PASSWORD en server/.env antes de ejecutar el seed."
    );
  }

  if (!EMAIL_REGEX.test(correo)) {
    throw new Error("ADMIN_EMAIL no tiene un formato de correo válido.");
  }

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD debe tener al menos 8 caracteres.");
  }

  await initDb();

  const passwordHash = await bcrypt.hash(password, 12);
  const usuario = await Usuario.upsertAdmin({
    correo,
    passwordHash,
  });

  console.log(`Administrador creado o actualizado: ${usuario.correo}`);
}

try {
  await seedAdmin();
} catch (error) {
  console.error("Error creando el administrador:", error.message);
  process.exitCode = 1;
} finally {
  db.close();
}
