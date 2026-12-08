import { createClient } from "@libsql/client";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { env } from "./env.js";

const serverDir = fileURLToPath(new URL("../../", import.meta.url));

/**
 * Convierte `file:data/local.db` en una URL absoluta para que el archivo
 * siempre se cree dentro de server/, se arranque desde donde se arranque.
 */
function resolveDatabaseUrl(rawUrl) {
  if (!rawUrl.startsWith("file:")) return rawUrl;

  const relativePath = rawUrl.slice("file:".length);

  if (path.isAbsolute(relativePath)) return rawUrl;

  return pathToFileURL(path.resolve(serverDir, relativePath)).href;
}

export const db = createClient({
  url: resolveDatabaseUrl(env.TURSO_DATABASE_URL),
  authToken: env.TURSO_AUTH_TOKEN,
});

const schema = [
  `CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    correo TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    rol TEXT NOT NULL DEFAULT 'admin',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`,
  `CREATE TABLE IF NOT EXISTS mensajes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    correo TEXT NOT NULL,
    mensaje TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`,
  `CREATE INDEX IF NOT EXISTS idx_mensajes_created_at
    ON mensajes (created_at DESC)`,
];

export async function initDb() {
  await db.batch(schema, "write");
}
