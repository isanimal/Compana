function getSignalScore(signals, signalType) {
  const matchedSignal = signals.find((signal) => signal.type === signalType);

  return matchedSignal ? matchedSignal.score : 0;
}

function buildStateInsight(state) {
  if (state === "overwhelmed") {
    return "Things may feel heavier than usual right now, so a calmer and smaller next step may help more than pushing harder.";
  }

  if (state === "transition") {
    return "You seem to be in the middle of a transition, where some movement is already there but the direction still needs more shape.";
  }

  if (state === "stuck") {
    return "Something seems to be holding your momentum in place right now, even though part of you still wants to move forward.";
  }

  return "You seem to be exploring many things, but have not found a clear direction yet.";
}

function buildSignalReflection(signals) {
  if (getSignalScore(signals, "lack_of_direction") > 0) {
    return "It may not be that you need more options. You may need a simpler way to narrow them.";
  }

  if (getSignalScore(signals, "overthinking") > 0) {
    return "It also sounds like thinking has started to crowd out action, which is very common when the next move feels important.";
  }

  if (getSignalScore(signals, "fear_of_wrong_choice") > 0) {
    return "Part of the difficulty may be the pressure to choose correctly before you feel fully ready.";
  }

  if (getSignalScore(signals, "inconsistency") > 0) {
    return "The challenge may be less about interest and more about finding a rhythm that feels sustainable.";
  }

  if (getSignalScore(signals, "low_energy") > 0) {
    return "Low energy may be making everything feel harder to hold, which means the next step should stay gentle and realistic.";
  }

  return "A smaller and clearer next step may help reduce some of the noise.";
}

function generateInsight({ state, signals = [] }) {
  return {
    insight: `${buildStateInsight(state)} ${buildSignalReflection(signals)}`,
  };
}

module.exports = {
  getSignalScore,
  buildStateInsight,
  buildSignalReflection,
  generateInsight,
};
