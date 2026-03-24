const progressService = require("../services/progress.service");
const { successResponse } = require("../utils/response-formatter");

function saveProgress(req, res) {
  const progress = progressService.saveProgress(req.body);

  res
    .status(200)
    .json(successResponse("Progress updated successfully", progress));
}

module.exports = {
  saveProgress,
};
