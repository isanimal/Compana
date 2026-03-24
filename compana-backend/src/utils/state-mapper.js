function normalizeValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function hasPattern(context, pattern) {
  return Array.isArray(context.storyPatterns) && context.storyPatterns.includes(pattern);
}

const STATE_RULES = [
  {
    state: "overwhelmed",
    // Strong low-energy signals should win first because they affect how heavy
    // the next step should feel, regardless of the exact problem category.
    when: (context) =>
      context.currentEnergy === "tired" || hasPattern(context, "burnout_or_low_energy"),
  },
  {
    state: "overwhelmed",
    // Explicitly overwhelmed energy means the user likely needs clarity and less pressure.
    when: (context) => context.currentEnergy === "overwhelmed",
  },
  {
    state: "transition",
    // Struggling with consistency usually means the user has movement already,
    // but needs a steadier rhythm rather than a brand-new direction.
    when: (context, problemType) => problemType === "consistency-friction",
  },
  {
    state: "stuck",
    // Fear-based stories often indicate internal hesitation more than lack of ideas.
    when: (context, problemType) =>
      problemType === "self-trust-friction" || hasPattern(context, "fear_of_wrong_choice"),
  },
  {
    state: "uncertain but ready",
    // "Ready but unsure" means willingness is present even if clarity is incomplete.
    when: (context) => context.currentEnergy === "ready but unsure",
  },
  {
    state: "exploration",
    // Direction confusion and choice overload usually mean the person is still
    // exploring what deserves focus.
    when: (context, problemType) =>
      problemType === "choice-overload" ||
      problemType === "starting-friction" ||
      hasPattern(context, "lack_of_direction") ||
      context.mainDifficulty === "choosing" ||
      context.mainDifficulty === "starting",
  },
];

function mapState(context, problemType) {
  const normalizedContext = {
    ...context,
    mainDifficulty: normalizeValue(context.mainDifficulty),
    currentEnergy: normalizeValue(context.currentEnergy),
  };

  const matchedRule = STATE_RULES.find((rule) =>
    rule.when(normalizedContext, problemType)
  );

  return matchedRule ? matchedRule.state : "exploration";
}

module.exports = {
  STATE_RULES,
  mapState,
  hasPattern,
};
