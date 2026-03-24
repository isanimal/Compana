const questions = [
  {
    id: "situation",
    label: "What best describes your current situation?",
    type: "single-select",
    options: ["student", "recent-graduate", "working", "between-jobs"],
  },
  {
    id: "stuck",
    label: "What feels most difficult right now?",
    type: "single-select",
    options: [
      "dont-know-start",
      "too-many-choices",
      "afraid-wrong-choice",
      "know-but-not-acting",
    ],
  },
  {
    id: "drawnTo",
    label: "Which area are you most drawn to?",
    type: "single-select",
    options: ["data", "technology", "business-product", "dont-know"],
  },
  {
    id: "feeling",
    label: "How are you feeling about your next step?",
    type: "single-select",
    options: ["confused", "overwhelmed", "curious", "stuck"],
  },
];

const directions = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    description: "Work with numbers, patterns, and simple business insights.",
  },
  {
    id: "software-developer",
    title: "Software Developer",
    description: "Build digital tools and solve structured problems with code.",
  },
  {
    id: "product-business",
    title: "Product / Business",
    description: "Shape ideas, workflows, and decisions into useful outcomes.",
  },
];

module.exports = {
  questions,
  directions,
};
