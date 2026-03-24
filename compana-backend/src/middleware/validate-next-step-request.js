const HttpError = require("../utils/http-error");

const REQUIRED_FIELDS = [
  "previousAction",
  "progressStatus",
  "reflection",
];
const ALLOWED_PROGRESS_STATUS = ["not started", "trying", "done"];

function isMissing(value) {
  return typeof value !== "string" || value.trim() === "";
}

function normalizeValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function validateNextStepRequest(req, res, next) {
  const missingFields = REQUIRED_FIELDS.filter((field) => isMissing(req.body[field]));

  if (missingFields.length > 0) {
    return next(
      new HttpError(400, "Validation failed", {
        missingFields,
        requiredFields: REQUIRED_FIELDS,
      })
    );
  }

  if (!ALLOWED_PROGRESS_STATUS.includes(normalizeValue(req.body.progressStatus))) {
    return next(
      new HttpError(400, "Invalid progressStatus value", {
        allowedValues: ["Not started", "Trying", "Done"],
      })
    );
  }

  next();
}

module.exports = validateNextStepRequest;
