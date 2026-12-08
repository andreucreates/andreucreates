import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import routes from "./routes/index.js";

const app = express();

app.disable("x-powered-by");

app.use(
  cors({
    origin(origin, callback) {
      // Peticiones sin Origin (curl, Postman, health checks) siempre pasan.
      if (!origin) return callback(null, true);

      if (env.CORS_ORIGINS.includes("*") || env.CORS_ORIGINS.includes(origin)) {
        return callback(null, true);
      }

      // No lanzamos error: simplemente no añadimos las cabeceras CORS.
      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "100kb" }));

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
