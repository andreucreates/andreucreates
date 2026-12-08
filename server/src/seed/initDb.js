import { db, initDb } from "../config/db.js";

try {
  await initDb();
  console.log("Esquema de base de datos creado o verificado correctamente.");
} catch (error) {
  console.error("No se pudo inicializar la base de datos:", error);
  process.exitCode = 1;
} finally {
  db.close();
}
