const nextStepService = require("../services/next-step.service");
const { successResponse } = require("../utils/response-formatter");

function generateNextStep(req, res) {
  const result = nextStepService.generateNextStep(req.body);

  res
    .status(200)
    .json(successResponse("Next step generated successfully", result));
}

module.exports = {
  generateNextStep,
};
