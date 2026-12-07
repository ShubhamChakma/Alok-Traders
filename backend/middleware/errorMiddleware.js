export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  let status = err.status || err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (
    err.name === "ValidationError" ||
    err.name === "CastError" ||
    err.name === "MulterError"
  ) {
    status = 400;
  }

  if (err.code === 11000) {
    status = 409;
    message = "A record with these details already exists";
  }

  if (status >= 500) {
    console.error(err);
    message = "Internal server error";
  }

  res.status(status).json({
    success: false,
    message,
  });
}