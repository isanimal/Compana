function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

const STORY_PATTERN_MAP = {
  lack_of_direction: [
    "i don't know where to start",
    "i do not know where to start",
    "not sure where to start",
    "don't know what to focus on",
    "do not know what to focus on",
    "don't know what direction",
    "do not know what direction",
    "lost",
    "confused",
    "unclear",
    "no direction",
    "what to focus on",
  ],
  overthinking: [
    "overthinking",
    "thinking too much",
    "keep thinking",
    "stuck in my head",
    "stuck in thinking",
    "keep researching",
    "researching too much",
    "planning too much",
    "can't decide because i keep thinking",
  ],
  fear_of_wrong_choice: [
    "afraid",
    "afraid of the wrong choice",
    "afraid to choose",
    "fear",
    "fear of making the wrong choice",
    "wrong choice",
    "choose wrong",
    "make the wrong decision",
    "pick the wrong path",
  ],
  inconsistency: [
    "can't stay consistent",
    "cannot stay consistent",
    "not consistent",
    "inconsistent",
    "start and stop",
    "stop and start",
    "can't keep going",
    "cannot keep going",
    "lose momentum",
    "hard to keep up",
  ],
  burnout_or_low_energy: [
    "burnout",
    "burned out",
    "burnt out",
    "low energy",
    "tired",
    "drained",
    "exhausted",
    "mentally tired",
    "no energy",
    "worn out",
  ],
};

function includesPhrase(text, phrase) {
  return text.includes(phrase);
}

function countCategoryMatches(text, phrases) {
  return phrases.reduce((count, phrase) => {
    return includesPhrase(text, phrase) ? count + 1 : count;
  }, 0);
}

function parseStoryPatterns(story) {
  const normalizedStory = normalizeText(story);

  if (!normalizedStory) {
    return [];
  }

  const matches = Object.entries(STORY_PATTERN_MAP)
    .map(([category, phrases]) => ({
      category,
      score: countCategoryMatches(normalizedStory, phrases),
    }))
    .filter((entry) => entry.score > 0)
    .sort((left, right) => right.score - left.score)
    .map((entry) => entry.category);

  return matches;
}

function hasStoryPattern(story, category) {
  return parseStoryPatterns(story).includes(category);
}

module.exports = {
  STORY_PATTERN_MAP,
  normalizeText,
  includesPhrase,
  countCategoryMatches,
  parseStoryPatterns,
  hasStoryPattern,
};
