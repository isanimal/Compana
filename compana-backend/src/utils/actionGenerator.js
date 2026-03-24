function normalizeDirection(direction) {
  return String(direction || "").trim();
}

function pickPrimaryGap(gaps = []) {
  return gaps[0] || "clarity";
}

const ACTION_TEMPLATES = {
  exploration: {
    "Data Analyst": {
      default: "Spend 1 hour exploring a simple dataset and write 3 insights.",
      clarity:
        "Spend 1 hour exploring a simple dataset and write 3 insights about what stands out.",
      focus:
        "Choose one simple dataset, spend 45 minutes looking through it, and write down the one question you want to explore further.",
      "basic skill foundation":
        "Open one beginner spreadsheet or dataset exercise and finish one small task today.",
    },
    "Software / Technology": {
      default:
        "Try one 30-minute beginner coding exercise and write 3 short notes about what felt clear and what felt confusing.",
      clarity:
        "Try one 30-minute beginner coding exercise and write 3 short notes about what felt clear and what felt confusing.",
      focus:
        "Choose one simple coding tutorial, complete the first section, and write one sentence about whether you want to continue.",
      "basic skill foundation":
        "Complete one very small beginner coding task today and note the one concept you understood better.",
    },
    "Product / Business": {
      default:
        "Read one short beginner article about product or business thinking and write 3 short takeaways.",
      clarity:
        "Read one short beginner article about product or business thinking and write 3 short takeaways.",
      focus:
        "Pick one product you use often and write down one problem it solves and one reason that interests you.",
    },
    "Exploration first": {
      default:
        "Write down 1 direction you want to explore and why, then give it 30 focused minutes today.",
      clarity:
        "Write down 1 direction you want to explore and why, then give it 30 focused minutes today.",
      focus:
        "List 2 possible directions, circle 1 that feels most interesting, and spend 20 minutes exploring only that one.",
    },
  },
  transition: {
    "Data Analyst": {
      default:
        "Do one 30-minute data exercise today and decide exactly when you will do the next one.",
      consistency:
        "Block one 30-minute session today for a simple data task and finish only that task.",
    },
    "Software / Technology": {
      default:
        "Complete one small coding task today and write one sentence about the part you want to practice again.",
      consistency:
        "Pick one small coding task you can finish today and work on it for 30 minutes without switching topics.",
    },
    "Product / Business": {
      default:
        "Write down one product problem you notice this week and one possible improvement idea.",
      consistency:
        "Choose one short product-thinking exercise and schedule 30 focused minutes for it today.",
    },
    "Exploration first": {
      default:
        "Choose one direction to revisit today for 30 minutes and stop when the timer ends.",
    },
  },
  overwhelmed: {
    "Data Analyst": {
      default:
        "Open one beginner spreadsheet example and spend 20 minutes understanding just one part of it.",
      "energy management":
        "Spend 20 quiet minutes with one simple spreadsheet example and stop after understanding one small part.",
    },
    "Software / Technology": {
      default:
        "Try one 20-minute coding example and focus only on understanding one small concept.",
      "energy management":
        "Set a 20-minute timer and complete only the first step of one beginner coding task.",
    },
    "Product / Business": {
      default:
        "Read one short beginner article about product thinking and keep only one sentence that felt useful.",
      "energy management":
        "Read one short beginner article for 15 minutes and write down the one idea that felt easiest to remember.",
    },
    "Exploration first": {
      default:
        "Take a 20-minute walk, then write down the one direction that feels least heavy to explore next.",
      "energy management":
        "Take a 20-minute walk, then write down the one direction that feels least heavy to explore next.",
    },
  },
  stuck: {
    "Data Analyst": {
      default:
        "Try one beginner spreadsheet task and write one sentence about whether it felt energizing, neutral, or draining.",
      "decision confidence":
        "Try one beginner spreadsheet task and write one sentence about whether it felt energizing, neutral, or draining.",
    },
    "Software / Technology": {
      default:
        "Complete one very small coding exercise and write one sentence about whether you want to try another tomorrow.",
      "decision confidence":
        "Complete one very small coding exercise and write one sentence about whether you want to try another tomorrow.",
    },
    "Product / Business": {
      default:
        "Read one short beginner article about product thinking and note whether it makes you more curious or less curious.",
      "decision confidence":
        "Read one short beginner article about product thinking and note whether it makes you more curious or less curious.",
    },
    "Exploration first": {
      default:
        "Write down 1 direction you want to explore and why, then spend 20 minutes exploring only that option.",
      "decision confidence":
        "Write down 2 possible directions, circle the one you feel slightly more curious about, and give it 20 minutes today.",
    },
  },
};

function generateFirstAction({ state, direction, gaps = [] }) {
  const normalizedDirection = normalizeDirection(direction) || "Exploration first";
  const primaryGap = pickPrimaryGap(gaps);

  const stateTemplates = ACTION_TEMPLATES[state] || {};
  const directionTemplates = stateTemplates[normalizedDirection] || {};

  return {
    firstAction:
      directionTemplates[primaryGap] ||
      directionTemplates.default ||
      "Write down 1 direction you want to explore and why, then give it 20 focused minutes today.",
  };
}

module.exports = {
  ACTION_TEMPLATES,
  normalizeDirection,
  pickPrimaryGap,
  generateFirstAction,
};
