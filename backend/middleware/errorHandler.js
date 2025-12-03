const AppError = require("../utils/AppError");

const notFound = (req, res, next) => {
  return next(new AppError("Route not found", 404));
};

const errorHandler = (err, req, res, next) => {
  // Normalize error
  const statusCode = err.statusCode || 500;
  const isOperational = err.isOperational || false;

  // Log server errors (but avoid leaking secrets)
  console.error(
    `[${new Date().toISOString()}] Error:`,
    err.message,
    err.stack ? `\n${err.stack}` : ""
  );

  // Response body
  const payload = {
    success: false,
    error: {
      message: isOperational ? err.message : "Internal server error",
    },
  };

  // Include details in non-prod so devs can debug
  if (process.env.NODE_ENV !== "production") {
    payload.error.details = err.details || err.stack;
  }

  res.status(statusCode).json(payload);
};

module.exports = { AppError, notFound, errorHandler };
