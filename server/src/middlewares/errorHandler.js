export function notFound(req, res) {
  res.status(404).json({
    ok: false,
    error: "Ruta no encontrada.",
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
  }

  let message = err.message || "Error interno del servidor.";

  if (err.type === "entity.parse.failed") {
    message = "El cuerpo de la petición no es un JSON válido.";
  }

  res.status(status).json({
    ok: false,
    error: message,
  });
}
