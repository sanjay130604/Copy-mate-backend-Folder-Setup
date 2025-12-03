const { validationResult } = require("express-validator");
const { AppError } = require("./errorHandler");

module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // join messages or return first
    const message = errors.array().map((e) => e.msg).join(", ");
    return next(new AppError(message, 400));
  }
  return next();
};
