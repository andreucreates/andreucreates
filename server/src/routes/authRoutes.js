import { Router } from "express";
import { login, me } from "../controllers/authController.js";
import { requiereAuth } from "../middlewares/auth.js";

const router = Router();

router.post("/login", login);
router.get("/me", requiereAuth, me);

export default router;
