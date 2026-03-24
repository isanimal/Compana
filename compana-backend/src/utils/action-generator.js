function pickPrimaryDirection(directions = []) {
  return directions[0] || "Exploration first";
}

function pickPrimaryGap(gaps = []) {
  return gaps[0] || "clarity";
}

const ACTION_TEMPLATE_MAP = {
  exploration: {
    "Exploration first": {
      clarity:
        "Take a 20-minute walk, then write down one direction you are most curious about and one reason it stands out right now.",
      "exploration discipline":
        "Set a 30-minute timer and explore one possible direction only, then write a 3-line summary of what felt interesting.",
    },
    "Data Analyst": {
      clarity:
        "Spend 1 hour exploring a simple spreadsheet task and write a 3-line summary.",
      "basic data handling":
        "Spend 1 hour exploring a simple spreadsheet task and write a 3-line summary.",
      "problem solving":
        "Complete one small spreadsheet exercise and write down the one step that felt most useful.",
    },
    "Product / Business": {
      clarity:
        "Read one short beginner article about product thinking and summarize the part that felt most interesting.",
      "problem solving":
        "Pick one product you use often and write down one problem it solves and one thing you would improve.",
    },
    "Software / Technology": {
      clarity:
        "Try one 30-minute beginner coding exercise and write a 3-line note about what felt clear and what felt confusing.",
      "problem solving":
        "Complete one small coding challenge and write down how you approached the problem in 3 short lines.",
    },
  },
  transition: {
    "Data Analyst": {
      consistency:
        "Block one 30-minute session today for a simple data exercise and decide exactly when you will do it.",
      "problem solving":
        "Work through one beginner data task and write down the step where you paused the longest.",
    },
    "Software / Technology": {
      consistency:
        "Pick one small coding task you can finish today and work on it for 30 minutes without switching topics.",
      "problem solving":
        "Try one small technical problem and write one short note about how you broke it down.",
    },
    "Product / Business": {
      consistency:
        "Choose one short product-thinking exercise and schedule 30 focused minutes for it today.",
      "problem solving":
        "Write down one user problem from a product you know and one practical way it could be improved.",
    },
  },
  overwhelmed: {
    "Exploration first": {
      clarity:
        "Take a 20-minute pause away from screens, then write down the one question that feels most important right now.",
      consistency:
        "Choose one very small task you can finish today and ignore the rest for now.",
    },
    "Data Analyst": {
      clarity:
        "Open one beginner spreadsheet example and spend 20 minutes understanding just one part of it.",
    },
    "Product / Business": {
      clarity:
        "Read one short beginner article about product thinking and keep only one sentence that felt useful.",
    },
  },
  stuck: {
    "Exploration first": {
      "confidence in choosing":
        "Write down two possible directions, circle the one you feel slightly more curious about, and give it 30 minutes today.",
      "exploration discipline":
        "Choose one direction to explore today and stop after 30 minutes, even if it still feels unfinished.",
    },
    "Product / Business": {
      "confidence in choosing":
        "Read one short beginner article about product thinking and note whether it makes you more or less curious.",
    },
    "Data Analyst": {
      "confidence in choosing":
        "Try one beginner spreadsheet task and notice whether the work feels energizing, neutral, or draining.",
    },
  },
  "uncertain but ready": {
    "Data Analyst": {
      "confidence in choosing":
        "Spend 1 hour exploring a simple spreadsheet task and write a 3-line summary.",
      "problem solving":
        "Finish one beginner spreadsheet task and write one sentence about what you would try next.",
    },
    "Software / Technology": {
      "confidence in choosing":
        "Try one small coding exercise today and write one sentence about whether you want to try another tomorrow.",
      "problem solving":
        "Build one very small program and note the part that felt most satisfying to solve.",
    },
    "Product / Business": {
      "confidence in choosing":
        "Read one short beginner article about product thinking and summarize the part that felt most interesting.",
      "problem solving":
        "Write down one user problem you notice in a product and one small improvement idea.",
    },
    "Exploration first": {
      "confidence in choosing":
        "Choose one direction you feel slightly more curious about and give it one focused 30-minute session today.",
    },
  },
};

function generateFirstAction({ state, directions, gaps }) {
  const primaryDirection = pickPrimaryDirection(directions);
  const primaryGap = pickPrimaryGap(gaps);

  const stateTemplates = ACTION_TEMPLATE_MAP[state] || {};
  const directionTemplates = stateTemplates[primaryDirection] || {};

  if (directionTemplates[primaryGap]) {
    return directionTemplates[primaryGap];
  }

  if (directionTemplates.clarity) {
    return directionTemplates.clarity;
  }

  return "Take 20 minutes today to focus on one direction only, then write a 3-line note about what felt most interesting.";
}

module.exports = {
  ACTION_TEMPLATE_MAP,
  pickPrimaryDirection,
  pickPrimaryGap,
  generateFirstAction,
};
