function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function getSignalScore(signals, signalType) {
  const matchedSignal = signals.find((signal) => signal.type === signalType);

  return matchedSignal ? matchedSignal.score : 0;
}

function buildDirectionSet() {
  return new Set();
}

function addDirection(directions, direction) {
  if (directions.size < 2) {
    directions.add(direction);
  }
}

function mapDirections({ signals = [], story = "" }) {
  const normalizedStory = normalizeText(story);
  const directions = buildDirectionSet();

  if (includesAny(normalizedStory, ["data", "spreadsheet", "analysis", "numbers"])) {
    addDirection(directions, "Data Analyst");
  }

  if (
    includesAny(normalizedStory, ["coding", "code", "software", "technology", "app"])
  ) {
    addDirection(directions, "Software / Technology");
  }

  if (
    includesAny(normalizedStory, ["business", "product", "users", "market", "strategy"])
  ) {
    addDirection(directions, "Product / Business");
  }

  // If direction clarity is still low, keep an exploratory option in the output.
  if (getSignalScore(signals, "lack_of_direction") > 0 && directions.size < 2) {
    addDirection(directions, "Exploration first");
  }

  // If the story is still unclear and no specific domain was detected, default
  // to a calm exploration-first recommendation plus one broad adjacent direction.
  if (directions.size === 0) {
    addDirection(directions, "Exploration first");
    addDirection(directions, "Product / Business");
  }

  // Keep one exploratory option available when the story carries uncertainty
  // but only one concrete direction was found.
  if (directions.size === 1 && getSignalScore(signals, "lack_of_direction") > 0) {
    addDirection(directions, "Exploration first");
  }

  return {
    directions: Array.from(directions).slice(0, 2),
  };
}

module.exports = {
  normalizeText,
  includesAny,
  getSignalScore,
  addDirection,
  mapDirections,
};
