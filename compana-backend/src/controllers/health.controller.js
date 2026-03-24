const healthService = require("../services/health.service");
const { successResponse } = require("../utils/response-formatter");

function getHealth(req, res) {
  const health = healthService.getHealthStatus();

  res.status(200).json(successResponse("Health check passed", health));
}

module.exports = {
  getHealth,
};
