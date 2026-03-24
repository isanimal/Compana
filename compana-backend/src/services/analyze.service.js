const {
  buildConversationSnapshot,
} = require("../utils/conversationEngine");
const { logEvaluation } = require("../utils/evaluation-logger");
const { findSimilarCase } = require("../utils/similarity-fallback");

function buildFallbackAnalysis() {
  return {
    state: "exploration",
    insight:
      "You seem to be exploring many things right now. A smaller and clearer next step may help bring a bit more direction.",
    directions: ["Exploration first", "Product / Business"],
    gaps: ["clarity", "focus"],
    firstAction:
      "Write down 1 direction you want to explore and why, then give it 20 focused minutes today.",
  };
}

function buildSimilarityFallback(story) {
  const similarCase = findSimilarCase(story);

  if (!similarCase) {
    return null;
  }

  return similarCase.output;
}

function normalizeInput(input) {
  return {
    story: String(input.story || ""),
    followUpAnswers: {
      mainDifficulty: String(input.followUpAnswers?.mainDifficulty || ""),
      currentEnergy: String(input.followUpAnswers?.currentEnergy || ""),
      currentSituation: String(input.followUpAnswers?.currentSituation || ""),
    },
  };
}

function hasWeakSignals(snapshot) {
  return !Array.isArray(snapshot?.signals) || snapshot.signals.length === 0;
}

function generateAnalysis(input) {
  const normalizedInput = normalizeInput(input);

  try {
    const snapshot = buildConversationSnapshot(normalizedInput);
    const similarityFallback = buildSimilarityFallback(normalizedInput.story);

    if (
      !snapshot ||
      !snapshot.state ||
      !snapshot.insight ||
      !Array.isArray(snapshot.directions) ||
      !Array.isArray(snapshot.gaps) ||
      !snapshot.firstAction
    ) {
      const fallback = similarityFallback || buildFallbackAnalysis();

      logEvaluation({
        story: normalizedInput.story,
        signals: snapshot.signals || [],
        state: fallback.state,
        output: fallback,
      });

      return fallback;
    }

    const analysis = hasWeakSignals(snapshot) && similarityFallback
      ? {
        state: similarityFallback.state,
        insight: similarityFallback.insight,
        directions: similarityFallback.directions.slice(0, 2),
        gaps: similarityFallback.gaps.slice(0, 3),
        firstAction: similarityFallback.firstAction,
      }
      : {
      state: snapshot.state,
      insight: snapshot.insight,
      directions: snapshot.directions.slice(0, 2),
      gaps: snapshot.gaps.slice(0, 3),
      firstAction: snapshot.firstAction,
      };

    logEvaluation({
      story: normalizedInput.story,
      signals: snapshot.signals,
      state: analysis.state,
      output: analysis,
    });

    return analysis;
  } catch (error) {
    const fallback = buildSimilarityFallback(normalizedInput.story) || buildFallbackAnalysis();

    logEvaluation({
      story: normalizedInput.story,
      signals: [],
      state: fallback.state,
      output: fallback,
    });

    return fallback;
  }
}

module.exports = {
  buildFallbackAnalysis,
  normalizeInput,
  generateAnalysis,
};
