import { Router } from "express";
import authRoutes from "./authRoutes.js";
import mensajesRoutes from "./mensajesRoutes.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({
    ok: true,
    data: {
      status: "ok",
      timestamp: new Date().toISOString(),
    },
  });
});

router.use("/auth", authRoutes);
router.use("/mensajes", mensajesRoutes);

export default router;
