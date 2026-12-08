import { db } from "../config/db.js";

const COLUMNS = "id, nombre, correo, mensaje, created_at, updated_at";

function mapRow(row) {
  return {
    id: Number(row.id),
    nombre: row.nombre,
    correo: row.correo,
    mensaje: row.mensaje,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

/**
 * Modelo de mensajes. Toda la persistencia con libSQL/Turso vive aquí.
 */
export default class Mensaje {
  static async findAll() {
    const result = await db.execute(
      `SELECT ${COLUMNS} FROM mensajes ORDER BY created_at DESC, id DESC`
    );

    return result.rows.map(mapRow);
  }

  static async findById(id) {
    const result = await db.execute({
      sql: `SELECT ${COLUMNS} FROM mensajes WHERE id = ?`,
      args: [id],
    });

    return result.rows[0] ? mapRow(result.rows[0]) : null;
  }

  static async create({ nombre, correo, mensaje }) {
    const result = await db.execute({
      sql: "INSERT INTO mensajes (nombre, correo, mensaje) VALUES (?, ?, ?)",
      args: [nombre, correo, mensaje],
    });

    return this.findById(Number(result.lastInsertRowid));
  }

  static async update(id, { nombre, correo, mensaje }) {
    const result = await db.execute({
      sql: `UPDATE mensajes
            SET nombre = ?,
                correo = ?,
                mensaje = ?,
                updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
            WHERE id = ?`,
      args: [nombre, correo, mensaje, id],
    });

    if (result.rowsAffected === 0) return null;

    return this.findById(id);
  }

  static async updatePartial(id, fields) {
    const allowedFields = ["nombre", "correo", "mensaje"];
    const entries = Object.entries(fields).filter(([key]) =>
      allowedFields.includes(key)
    );

    if (entries.length === 0) return this.findById(id);

    const assignments = entries.map(([key]) => `${key} = ?`).join(", ");
    const args = entries.map(([, value]) => value);

    const result = await db.execute({
      sql: `UPDATE mensajes
            SET ${assignments},
                updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
            WHERE id = ?`,
      args: [...args, id],
    });

    if (result.rowsAffected === 0) return null;

    return this.findById(id);
  }

  static async remove(id) {
    const result = await db.execute({
      sql: "DELETE FROM mensajes WHERE id = ?",
      args: [id],
    });

    return result.rowsAffected > 0;
  }
}
