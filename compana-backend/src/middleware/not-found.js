const { errorResponse } = require("../utils/response-formatter");

function notFoundMiddleware(req, res, next) {
  res
    .status(404)
    .json(errorResponse(`Route not found: ${req.method} ${req.originalUrl}`));
}

module.exports = notFoundMiddleware;
