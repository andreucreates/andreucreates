import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

// Carga siempre server/.env, independientemente del directorio desde el que
// se ejecute el proceso (por ejemplo, `npm --prefix server run dev`).
dotenv.config({
  path: fileURLToPath(new URL("../../.env", import.meta.url)),
  quiet: true,
});

function required(name) {
  const value = process.env[name];

  if (!value || !value.trim()) {
    throw new Error(
      `Falta la variable de entorno ${name}. Revisa server/.env (puedes copiar server/.env.example).`
    );
  }

  return value.trim();
}

export const env = {
  PORT: Number(process.env.PORT) || 3001,
  NODE_ENV: process.env.NODE_ENV?.trim() || "development",
  TURSO_DATABASE_URL: required("TURSO_DATABASE_URL"),
  TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN?.trim() || undefined,
  JWT_SECRET: required("JWT_SECRET"),
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN?.trim() || "8h",
  CORS_ORIGINS: (
    process.env.CORS_ORIGINS ||
    "http://localhost:5173,https://andreucreates.dev"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  ADMIN_EMAIL: process.env.ADMIN_EMAIL?.trim().toLowerCase() || "",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "",
};
