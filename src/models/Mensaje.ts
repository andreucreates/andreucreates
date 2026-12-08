export type MensajeApi = {
  id: number;
  nombre: string;
  correo: string;
  mensaje: string;
  created_at: string;
  updated_at: string;
};

export default class Mensaje {
  id: number;
  createdAt: string;
  updatedAt: string;
  nombre: string;
  correo: string;
  mensaje: string;

  constructor(
    id: number,
    createdAt: string,
    updatedAt: string,
    nombre: string,
    correo: string,
    mensaje: string
  ) {
    this.id = id;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.nombre = nombre;
    this.correo = correo;
    this.mensaje = mensaje;
  }

  static fromApi(datosDB: MensajeApi) {
    return new Mensaje(
      datosDB.id,
      datosDB.created_at,
      datosDB.updated_at,
      datosDB.nombre,
      datosDB.correo,
      datosDB.mensaje
    );
  }
}
