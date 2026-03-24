function normalizeValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function hasPattern(context, pattern) {
  return Array.isArray(context.storyPatterns) && context.storyPatterns.includes(pattern);
}

const DIRECTION_RULES = [
  {
    directions: ["Exploration first", "Product / Business"],
    // When the user explicitly does not know where to focus yet, keep the
    // output realistic by offering exploration as the main direction.
    when: (context) =>
      hasPattern(context, "lack_of_direction") &&
      context.mainDifficulty === "starting",
  },
  {
    directions: ["Data Analyst", "Product / Business"],
    // Choice overload plus direction uncertainty often benefits from two broad,
    // adjacent paths instead of a narrow technical recommendation.
    when: (context, problemType) =>
      problemType === "choice-overload" &&
      (context.mainDifficulty === "choosing" || hasPattern(context, "lack_of_direction")),
  },
  {
    directions: ["Data Analyst", "Product / Business"],
    when: (context) =>
      includesAny(context.story, ["data", "spreadsheet", "analysis", "numbers"]),
  },
  {
    directions: ["Software / Technology", "Data Analyst"],
    when: (context) =>
      includesAny(context.story, ["build", "code", "app", "software", "tech"]),
  },
  {
    directions: ["Product / Business", "Software / Technology"],
    when: (context) =>
      includesAny(context.story, ["product", "business", "users", "ideas"]),
  },
  {
    directions: ["Exploration first", "Data Analyst"],
    // "I still don't know" situations should keep one exploratory option available.
    when: (context) =>
      hasPattern(context, "lack_of_direction") ||
      context.currentEnergy === "curious but confused",
  },
];

function mapDirections(context, problemType) {
  const normalizedContext = {
    ...context,
    story: normalizeValue(context.story),
    mainDifficulty: normalizeValue(context.mainDifficulty),
    currentEnergy: normalizeValue(context.currentEnergy),
  };

  const matchedRule = DIRECTION_RULES.find((rule) =>
    rule.when(normalizedContext, problemType)
  );

  const directions = matchedRule
    ? matchedRule.directions
    : ["Exploration first", "Product / Business"];

  return directions.slice(0, 2);
}

module.exports = {
  DIRECTION_RULES,
  mapDirections,
  hasPattern,
};
