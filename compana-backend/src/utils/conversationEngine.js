const { extractSignals } = require("./keywordClassifier");
const { mapState } = require("./stateMapper");
const { mapDirections } = require("./directionMapper");
const { generateGaps } = require("./gapGenerator");
const { generateFirstAction } = require("./actionGenerator");
const { generateInsight } = require("./insightGenerator");

function pickPrimaryDirection(directions = []) {
  return directions[0] || "Exploration first";
}

function buildConversationSnapshot({ story = "", followUpAnswers = {} }) {
  const { signals } = extractSignals(story);
  const { state } = mapState({ signals, followUpAnswers });
  const { directions } = mapDirections({ signals, story });
  const { gaps } = generateGaps({ state, signals });
  const { firstAction } = generateFirstAction({
    state,
    direction: pickPrimaryDirection(directions),
    gaps,
  });
  const { insight } = generateInsight({ state, signals });

  return {
    story,
    signals,
    state,
    insight,
    directions,
    gaps,
    firstAction,
  };
}

function runConversationEngine(input) {
  const snapshot = buildConversationSnapshot(input);

  return {
    state: snapshot.state,
    insight: snapshot.insight,
    directions: snapshot.directions,
    gaps: snapshot.gaps,
    firstAction: snapshot.firstAction,
  };
}

module.exports = {
  buildConversationSnapshot,
  pickPrimaryDirection,
  runConversationEngine,
};
