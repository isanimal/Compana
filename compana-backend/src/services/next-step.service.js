function normalizeValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function includesAny(value, keywords) {
  return keywords.some((keyword) => value.includes(keyword));
}

function buildContext(input) {
  return {
    previousAction: normalizeValue(input.previousAction),
    progressStatus: normalizeValue(input.progressStatus),
    reflection: normalizeValue(input.reflection),
  };
}

function resolveActionTrack(previousAction) {
  if (includesAny(previousAction, ["spreadsheet", "data", "formula"])) {
    return "data";
  }

  if (includesAny(previousAction, ["code", "coding", "program", "software"])) {
    return "technology";
  }

  if (includesAny(previousAction, ["product", "user", "business"])) {
    return "product-business";
  }

  return "exploration";
}

function buildNextInsight(context) {
  if (
    context.progressStatus === "done" &&
    includesAny(context.reflection, ["liked", "enjoyed", "interesting", "curious"])
  ) {
    return "You seem curious and engaged, which is a good sign. The confusion may simply mean you are entering a new skill area.";
  }

  if (context.progressStatus === "trying") {
    return "You have already started, which matters. The next step can stay small and specific so it feels easier to continue.";
  }

  if (includesAny(context.reflection, ["confused", "unclear", "stuck"])) {
    return "It makes sense that this still feels unclear. That usually means the next step should be simpler and more structured, not bigger.";
  }

  return "A helpful next step is usually small enough to try in one sitting and clear enough to learn from right away.";
}

function buildNextGap(context) {
  const actionTrack = resolveActionTrack(context.previousAction);

  if (
    actionTrack === "data" &&
    includesAny(context.reflection, ["formula", "formulas"])
  ) {
    return ["basic formulas"];
  }

  if (actionTrack === "data") {
    return ["basic data handling"];
  }

  if (actionTrack === "technology") {
    return ["basic coding confidence"];
  }

  if (actionTrack === "product-business") {
    return ["basic product thinking"];
  }

  return ["clarity"];
}

function buildNextAction(context, nextGap) {
  const actionTrack = resolveActionTrack(context.previousAction);
  const primaryGap = nextGap[0];

  if (actionTrack === "data" && primaryGap === "basic formulas") {
    return "Learn 3 basic spreadsheet formulas and write one sentence about when to use each one.";
  }

  if (actionTrack === "data") {
    return "Complete one simple spreadsheet task and write one sentence about what felt clearer than before.";
  }

  if (actionTrack === "technology") {
    return "Try one 20-minute beginner coding exercise and write one sentence about what part felt most understandable.";
  }

  if (actionTrack === "product-business") {
    return "Read one short beginner article about product thinking and summarize the part that felt most interesting.";
  }

  return "Take a 20-minute pause, then write down the one direction you feel most curious to explore next.";
}

function generateNextStep(input) {
  const context = buildContext(input);
  const nextGap = buildNextGap(context);

  return {
    nextInsight: buildNextInsight(context),
    nextGap,
    nextAction: buildNextAction(context, nextGap),
  };
}

module.exports = {
  buildContext,
  resolveActionTrack,
  buildNextInsight,
  buildNextGap,
  buildNextAction,
  generateNextStep,
};
