function normalizeValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function getSignalScore(signals, signalType) {
  const matchedSignal = signals.find((signal) => signal.type === signalType);

  return matchedSignal ? matchedSignal.score : 0;
}

function hasStrongSignal(signals, signalType, minimumScore = 2) {
  return getSignalScore(signals, signalType) >= minimumScore;
}

function buildContext(followUpAnswers = {}) {
  return {
    currentEnergy: normalizeValue(followUpAnswers.currentEnergy),
    currentSituation: normalizeValue(
      followUpAnswers.currentSituation || followUpAnswers.situation
    ),
  };
}

function mapState({ signals = [], followUpAnswers = {} }) {
  const context = buildContext(followUpAnswers);

  // If the person explicitly feels overwhelmed, that should win first because
  // it changes how gentle and small the next step should be.
  if (context.currentEnergy === "overwhelmed") {
    return { state: "overwhelmed" };
  }

  // Strong direction confusion usually means the user is still exploring, not
  // ready for a narrow commitment yet.
  if (hasStrongSignal(signals, "lack_of_direction")) {
    return { state: "exploration" };
  }

  // When the person is already working but feels confused, the issue is less
  // about starting from zero and more about being in the middle of a transition.
  if (
    context.currentSituation.includes("working") &&
    (context.currentEnergy.includes("confused") ||
      getSignalScore(signals, "lack_of_direction") > 0)
  ) {
    return { state: "transition" };
  }

  // Low energy combined with inconsistency usually means the person is stuck in
  // a way that needs a smaller and steadier action.
  if (
    getSignalScore(signals, "low_energy") > 0 &&
    getSignalScore(signals, "inconsistency") > 0
  ) {
    return { state: "stuck" };
  }

  // If there is still some direction confusion but not enough to be dominant,
  // exploration remains the safest default.
  if (getSignalScore(signals, "lack_of_direction") > 0) {
    return { state: "exploration" };
  }

  // Inconsistency on its own often means the person has movement already but
  // needs a better rhythm, so transition is a reasonable fit.
  if (getSignalScore(signals, "inconsistency") > 0) {
    return { state: "transition" };
  }

  // Fear and hesitation without stronger signals often look like being stuck.
  if (
    getSignalScore(signals, "fear_of_wrong_choice") > 0 ||
    getSignalScore(signals, "overthinking") > 0
  ) {
    return { state: "stuck" };
  }

  return { state: "exploration" };
}

module.exports = {
  normalizeValue,
  getSignalScore,
  hasStrongSignal,
  buildContext,
  mapState,
};
