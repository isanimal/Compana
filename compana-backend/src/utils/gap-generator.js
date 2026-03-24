function hasDirection(directions, target) {
  return Array.isArray(directions) && directions.includes(target);
}

const STATE_GAP_MAP = {
  exploration: ["clarity", "exploration discipline"],
  transition: ["consistency", "problem solving"],
  overwhelmed: ["clarity", "consistency"],
  stuck: ["confidence in choosing", "exploration discipline"],
  "uncertain but ready": ["confidence in choosing", "problem solving"],
};

const DIRECTION_GAP_MAP = {
  "Data Analyst": ["basic data handling", "problem solving"],
  "Software / Technology": ["problem solving", "consistency"],
  "Product / Business": ["clarity", "problem solving"],
  "Exploration first": ["exploration discipline", "clarity"],
};

function generateGaps({ state, directions, storyPatterns = [] }) {
  const gaps = new Set();

  // Start with the state's most relevant gentle gaps.
  (STATE_GAP_MAP[state] || []).forEach((gap) => gaps.add(gap));

  // Add one or two direction-specific gaps so the output feels grounded.
  directions.forEach((direction) => {
    (DIRECTION_GAP_MAP[direction] || []).forEach((gap) => gaps.add(gap));
  });

  // Story signals can nudge the gap list without taking over the result.
  if (storyPatterns.includes("overthinking")) {
    gaps.add("clarity");
  }

  if (storyPatterns.includes("fear_of_wrong_choice")) {
    gaps.add("confidence in choosing");
  }

  if (storyPatterns.includes("inconsistency")) {
    gaps.add("consistency");
  }

  if (storyPatterns.includes("lack_of_direction")) {
    gaps.add("exploration discipline");
  }

  // Always keep the list tight for the prototype: 2 to 3 only.
  const orderedGaps = Array.from(gaps);

  if (orderedGaps.length < 2) {
    orderedGaps.push("clarity", "confidence in choosing");
  }

  return Array.from(new Set(orderedGaps)).slice(0, 3);
}

module.exports = {
  STATE_GAP_MAP,
  DIRECTION_GAP_MAP,
  generateGaps,
  hasDirection,
};
