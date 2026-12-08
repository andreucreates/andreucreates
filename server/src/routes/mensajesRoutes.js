import { Router } from "express";
import {
  actualizarMensaje,
  actualizarMensajeParcial,
  crearMensaje,
  eliminarMensaje,
  listarMensajes,
  obtenerMensaje,
} from "../controllers/mensajesController.js";
import { requiereAdmin } from "../middlewares/auth.js";

const router = Router();

// Cualquiera puede enviar un mensaje desde el formulario de contacto.
router.post("/", crearMensaje);

// A partir de aquí todo requiere una sesión de administrador.
router.use(requiereAdmin);

router.get("/", listarMensajes);
router.get("/:id", obtenerMensaje);
router.put("/:id", actualizarMensaje);
router.patch("/:id", actualizarMensajeParcial);
router.delete("/:id", eliminarMensaje);

export default router;
