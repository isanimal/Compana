const SIGNAL_TAXONOMY = require("./signalTaxonomy");

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function includesMatch(text, candidate) {
  return text.includes(candidate);
}

function scoreSignalCategory(text, signalDefinition) {
  const keywordMatches = signalDefinition.keywords.reduce((score, keyword) => {
    return score + (includesMatch(text, keyword) ? 1 : 0);
  }, 0);

  const phraseMatches = signalDefinition.examplePhrases.reduce((score, phrase) => {
    return score + (includesMatch(text, phrase) ? 2 : 0);
  }, 0);

  return keywordMatches + phraseMatches;
}

function sortSignals(left, right) {
  if (right.score !== left.score) {
    return right.score - left.score;
  }

  return left.type.localeCompare(right.type);
}

function extractSignals(story) {
  const normalizedStory = normalizeText(story);

  if (!normalizedStory) {
    return { signals: [] };
  }

  const signals = Object.entries(SIGNAL_TAXONOMY)
    .map(([type, definition]) => ({
      type,
      score: scoreSignalCategory(normalizedStory, definition),
    }))
    .filter((signal) => signal.score > 0)
    .sort(sortSignals);

  return { signals };
}

module.exports = {
  SIGNAL_TAXONOMY,
  normalizeText,
  includesMatch,
  scoreSignalCategory,
  extractSignals,
};
