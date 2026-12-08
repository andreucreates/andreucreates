import app from "./app.js";
import { env } from "./config/env.js";
import { initDb } from "./config/db.js";

async function main() {
  await initDb();

  app.listen(env.PORT, () => {
    const databaseType = env.TURSO_DATABASE_URL.startsWith("file:")
      ? "archivo local (libSQL)"
      : "Turso Cloud";

    console.log(`API escuchando en http://localhost:${env.PORT}`);
    console.log(`Base de datos: ${databaseType}`);
  });
}

main().catch((error) => {
  console.error("No se pudo iniciar el servidor:", error);
  process.exit(1);
});
