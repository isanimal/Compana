const { errorResponse } = require("../utils/response-formatter");

function errorHandlerMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const errors = err.details && Array.isArray(err.details.errors)
    ? err.details.errors
    : err.details || [];

  res
    .status(statusCode)
    .json(errorResponse(err.message || "Internal server error", errors));
}

module.exports = errorHandlerMiddleware;
