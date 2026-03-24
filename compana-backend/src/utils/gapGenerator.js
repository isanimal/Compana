function getSignalScore(signals, signalType) {
  const matchedSignal = signals.find((signal) => signal.type === signalType);

  return matchedSignal ? matchedSignal.score : 0;
}

function addGap(gaps, gap) {
  if (gaps.size < 3) {
    gaps.add(gap);
  }
}

const STATE_GAP_RULES = {
  exploration: ["clarity", "focus"],
  transition: ["consistency", "focus"],
  overwhelmed: ["clarity", "energy management"],
  stuck: ["decision confidence", "consistency"],
};

function generateGaps({ state, signals = [] }) {
  const gaps = new Set();

  // Start from the gentlest state-level gaps so the result feels grounded.
  ;(STATE_GAP_RULES[state] || []).forEach((gap) => addGap(gaps, gap));

  // Overthinking usually points to hesitation and second-guessing, so confidence
  // in choosing becomes a useful gentle gap.
  if (getSignalScore(signals, "overthinking") > 0) {
    addGap(gaps, "decision confidence");
  }

  // Low energy should show up directly because it affects how realistic the
  // next step can feel.
  if (getSignalScore(signals, "low_energy") > 0) {
    addGap(gaps, "energy management");
  }

  if (getSignalScore(signals, "lack_of_direction") > 0) {
    addGap(gaps, "clarity");
  }

  if (getSignalScore(signals, "inconsistency") > 0) {
    addGap(gaps, "consistency");
  }

  if (getSignalScore(signals, "fear_of_wrong_choice") > 0) {
    addGap(gaps, "decision confidence");
  }

  // If the signal set is light, keep a small and readable fallback pool.
  if (gaps.size < 2) {
    addGap(gaps, "clarity");
    addGap(gaps, "focus");
    addGap(gaps, "basic skill foundation");
  }

  return {
    gaps: Array.from(gaps).slice(0, 3),
  };
}

module.exports = {
  STATE_GAP_RULES,
  getSignalScore,
  addGap,
  generateGaps,
};
