const HttpError = require("../utils/http-error");

const REQUIRED_FIELDS = ["story", "followUpAnswers"];
const ALLOWED_DIFFICULTIES = [
  "starting",
  "choosing",
  "staying consistent",
  "trusting myself",
];
const ALLOWED_ENERGY = [
  "overwhelmed",
  "curious but confused",
  "tired",
  "ready but unsure",
];
const MAX_STORY_LENGTH = 1000;
const MAX_FOLLOW_UP_LENGTH = 100;

function isMissing(value) {
  return typeof value !== "string" || value.trim() === "";
}

function normalizeValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function validateAnalyzeRequest(req, res, next) {
  const missingFields = REQUIRED_FIELDS.filter((field) => req.body[field] == null);

  if (missingFields.length > 0) {
    return next(
      new HttpError(400, "Validation failed", {
        missingFields,
        requiredFields: REQUIRED_FIELDS,
      })
    );
  }

  if (isMissing(req.body.story)) {
    return next(
      new HttpError(400, "Validation failed", {
        missingFields: ["story"],
        requiredFields: REQUIRED_FIELDS,
      })
    );
  }

  if (req.body.story.trim().length > MAX_STORY_LENGTH) {
    return next(
      new HttpError(400, "Story is too long", {
        errors: [
          {
            field: "story",
            message: `Story must be ${MAX_STORY_LENGTH} characters or fewer`,
          },
        ],
      })
    );
  }

  if (
    typeof req.body.followUpAnswers !== "object" ||
    Array.isArray(req.body.followUpAnswers)
  ) {
    return next(
      new HttpError(400, "Validation failed", {
        errors: ["followUpAnswers must be an object"],
      })
    );
  }

  const { mainDifficulty, currentEnergy } = req.body.followUpAnswers;

  if (isMissing(mainDifficulty) || isMissing(currentEnergy)) {
    return next(
      new HttpError(400, "Validation failed", {
        missingFields: [
          ...(isMissing(mainDifficulty) ? ["followUpAnswers.mainDifficulty"] : []),
          ...(isMissing(currentEnergy) ? ["followUpAnswers.currentEnergy"] : []),
        ],
      })
    );
  }

  if (mainDifficulty.trim().length > MAX_FOLLOW_UP_LENGTH) {
    return next(
      new HttpError(400, "Validation failed", {
        errors: [
          {
            field: "followUpAnswers.mainDifficulty",
            message: `mainDifficulty must be ${MAX_FOLLOW_UP_LENGTH} characters or fewer`,
          },
        ],
      })
    );
  }

  if (currentEnergy.trim().length > MAX_FOLLOW_UP_LENGTH) {
    return next(
      new HttpError(400, "Validation failed", {
        errors: [
          {
            field: "followUpAnswers.currentEnergy",
            message: `currentEnergy must be ${MAX_FOLLOW_UP_LENGTH} characters or fewer`,
          },
        ],
      })
    );
  }

  if (!ALLOWED_DIFFICULTIES.includes(normalizeValue(mainDifficulty))) {
    return next(
      new HttpError(400, "Invalid mainDifficulty value", {
        allowedValues: ALLOWED_DIFFICULTIES,
      })
    );
  }

  if (!ALLOWED_ENERGY.includes(normalizeValue(currentEnergy))) {
    return next(
      new HttpError(400, "Invalid currentEnergy value", {
        allowedValues: ALLOWED_ENERGY,
      })
    );
  }

  next();
}

module.exports = validateAnalyzeRequest;
