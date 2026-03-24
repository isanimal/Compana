const HttpError = require("../utils/http-error");

const REQUIRED_FIELDS = ["actionId", "status"];
const ALLOWED_STATUSES = ["Not started", "Trying", "Done"];

function isMissing(value) {
  return typeof value !== "string" || value.trim() === "";
}

function isAllowedStatus(value) {
  const normalizedValue = String(value || "").trim().toLowerCase();

  return ["not started", "trying", "done"].includes(normalizedValue);
}

function validateProgressRequest(req, res, next) {
  const missingFields = REQUIRED_FIELDS.filter((field) => isMissing(req.body[field]));

  if (missingFields.length > 0) {
    return next(
      new HttpError(400, "Validation failed", {
        missingFields,
        requiredFields: REQUIRED_FIELDS,
      })
    );
  }

  if (!isAllowedStatus(req.body.status)) {
    return next(
      new HttpError(400, "Invalid progress status", {
        allowedStatuses: ALLOWED_STATUSES,
      })
    );
  }

  next();
}

module.exports = validateProgressRequest;
