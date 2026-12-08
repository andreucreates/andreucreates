import { db } from "../config/db.js";

function mapRow(row) {
  return {
    id: Number(row.id),
    correo: row.correo,
    password_hash: row.password_hash,
    rol: row.rol,
    created_at: row.created_at,
  };
}

/**
 * Modelo de usuarios administradores.
 */
export default class Usuario {
  static async findByCorreo(correo) {
    const result = await db.execute({
      sql: `SELECT id, correo, password_hash, rol, created_at
            FROM usuarios
            WHERE correo = ?`,
      args: [correo],
    });

    return result.rows[0] ? mapRow(result.rows[0]) : null;
  }

  static async findById(id) {
    const result = await db.execute({
      sql: `SELECT id, correo, password_hash, rol, created_at
            FROM usuarios
            WHERE id = ?`,
      args: [id],
    });

    return result.rows[0] ? mapRow(result.rows[0]) : null;
  }

  static async upsertAdmin({ correo, passwordHash }) {
    await db.execute({
      sql: `INSERT INTO usuarios (correo, password_hash, rol)
            VALUES (?, ?, 'admin')
            ON CONFLICT(correo) DO UPDATE SET
              password_hash = excluded.password_hash,
              rol = 'admin'`,
      args: [correo, passwordHash],
    });

    return this.findByCorreo(correo);
  }

  static toPublic(usuario) {
    return {
      id: usuario.id,
      correo: usuario.correo,
      rol: usuario.rol,
    };
  }
}
