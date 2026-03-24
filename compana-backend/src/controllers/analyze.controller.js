const analyzeService = require("../services/analyze.service");
const { successResponse } = require("../utils/response-formatter");

function analyze(req, res) {
  const result = analyzeService.generateAnalysis(req.body);

  res
    .status(200)
    .json(successResponse("Analysis generated successfully", result));
}

module.exports = {
  analyze,
};
