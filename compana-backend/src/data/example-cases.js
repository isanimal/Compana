module.exports = [
  {
    id: "case-001",
    story: "I have been learning many things but I do not know what to focus on",
    output: {
      state: "exploration",
      insight:
        "You seem to be exploring many things, but have not found a clear direction yet. A simpler way to narrow your options may help more than gathering even more information.",
      directions: ["Data Analyst", "Product / Business"],
      gaps: ["clarity", "focus", "decision confidence"],
      firstAction:
        "Write down 2 directions you are considering, circle 1 that feels more interesting today, and spend 20 focused minutes exploring only that one.",
    },
  },
  {
    id: "case-002",
    story: "There are too many choices and I keep changing my mind",
    output: {
      state: "exploration",
      insight:
        "You seem to be exploring several possible paths at once. What may help now is reducing the number of choices you are actively holding.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["clarity", "focus", "decision confidence"],
      firstAction:
        "List 2 possible directions, choose 1 to explore today, and give it 30 minutes without comparing it to the other option.",
    },
  },
  {
    id: "case-003",
    story: "I feel lost and I do not know where to start",
    output: {
      state: "exploration",
      insight:
        "You seem to be exploring many things, but have not found a clear direction yet. The next step may need to be smaller and more concrete.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["clarity", "focus"],
      firstAction:
        "Write down 1 direction you want to explore and why, then give it 20 focused minutes today.",
    },
  },
  {
    id: "case-004",
    story: "I keep overthinking and researching instead of doing anything",
    output: {
      state: "stuck",
      insight:
        "It sounds like thinking has started to crowd out action. A smaller test may help you learn more than more analysis right now.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["decision confidence", "focus"],
      firstAction:
        "Choose 1 direction to test for 20 minutes today and write 2 lines about what felt interesting or unclear.",
    },
  },
  {
    id: "case-005",
    story: "I am afraid of choosing the wrong path",
    output: {
      state: "stuck",
      insight:
        "Part of the difficulty may be the pressure to choose correctly before you feel ready. A low-risk test can create clarity without needing a final decision.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["decision confidence", "clarity"],
      firstAction:
        "Write down 2 directions, circle the one you feel slightly more curious about, and give it 20 minutes today.",
    },
  },
  {
    id: "case-006",
    story: "I keep doubting myself before making a choice",
    output: {
      state: "stuck",
      insight:
        "Self-doubt seems to be making the next move feel heavier. A small action can help you learn without committing too far ahead.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["decision confidence", "focus"],
      firstAction:
        "Pick 1 direction to test today, spend 20 minutes with it, and write 1 sentence about whether you want to continue tomorrow.",
    },
  },
  {
    id: "case-007",
    story: "I cannot stay consistent even when I start",
    output: {
      state: "transition",
      insight:
        "You may already have some movement, but the challenge seems to be keeping a steady rhythm. A smaller routine may help more than a bigger plan.",
      directions: ["Exploration first", "Software / Technology"],
      gaps: ["consistency", "focus"],
      firstAction:
        "Choose one 30-minute task for today, finish only that task, and decide the exact time for your next session.",
    },
  },
  {
    id: "case-008",
    story: "I start and stop all the time",
    output: {
      state: "transition",
      insight:
        "The issue may be less about interest and more about rhythm. A manageable routine could make it easier to keep going.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["consistency", "focus"],
      firstAction:
        "Pick one small task you can finish today, work on it for 30 minutes, and stop when the timer ends.",
    },
  },
  {
    id: "case-009",
    story: "I feel tired and everything feels heavy",
    output: {
      state: "overwhelmed",
      insight:
        "Things may feel heavier than usual right now, so a calmer and smaller next step may help more than pushing harder.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["energy management", "clarity"],
      firstAction:
        "Take a 20-minute walk, then write down the one direction that feels least heavy to explore next.",
    },
  },
  {
    id: "case-010",
    story: "I think I am burned out and I do not have energy",
    output: {
      state: "overwhelmed",
      insight:
        "Low energy may be making everything feel harder to hold. The next step should stay gentle and realistic.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["energy management", "clarity"],
      firstAction:
        "Take 20 quiet minutes away from screens, then write down one small step that feels possible today.",
    },
  },
  {
    id: "case-011",
    story: "I like data but I do not know how to begin",
    output: {
      state: "exploration",
      insight:
        "There seems to be some interest in data, but the direction still needs clearer shape. A very small practical test may help.",
      directions: ["Data Analyst", "Exploration first"],
      gaps: ["clarity", "basic skill foundation"],
      firstAction:
        "Spend 1 hour exploring a simple dataset and write 3 insights about what stands out.",
    },
  },
  {
    id: "case-012",
    story: "I enjoy spreadsheets and numbers but I am still confused",
    output: {
      state: "transition",
      insight:
        "You seem to have some genuine interest already, but the path still feels incomplete. A small skill-building step may create more clarity.",
      directions: ["Data Analyst", "Product / Business"],
      gaps: ["basic skill foundation", "focus"],
      firstAction:
        "Open one simple spreadsheet exercise, finish one small task, and write down 2 things you understood better.",
    },
  },
  {
    id: "case-013",
    story: "I want to learn coding but I keep hesitating",
    output: {
      state: "stuck",
      insight:
        "There seems to be interest in technology, but hesitation is slowing your momentum. A very small test can help lower the pressure.",
      directions: ["Software / Technology", "Exploration first"],
      gaps: ["decision confidence", "basic skill foundation"],
      firstAction:
        "Try one 30-minute beginner coding exercise and write 3 short notes about what felt clear and what felt confusing.",
    },
  },
  {
    id: "case-014",
    story: "I want to build apps but I do not know if it is right for me",
    output: {
      state: "stuck",
      insight:
        "Uncertainty seems to be mixing with genuine curiosity. A low-risk practical test may help you learn more than deciding from a distance.",
      directions: ["Software / Technology", "Exploration first"],
      gaps: ["decision confidence", "clarity"],
      firstAction:
        "Complete one very small coding exercise and write one sentence about whether you want to try another tomorrow.",
    },
  },
  {
    id: "case-015",
    story: "I am interested in product but I do not know how to explore it",
    output: {
      state: "exploration",
      insight:
        "There seems to be some pull toward product thinking, but the path still feels abstract. A concrete first step may make it easier to understand.",
      directions: ["Product / Business", "Exploration first"],
      gaps: ["clarity", "basic skill foundation"],
      firstAction:
        "Read one short beginner article about product thinking and write 3 short takeaways.",
    },
  },
  {
    id: "case-016",
    story: "I like business ideas but I cannot focus on one thing",
    output: {
      state: "exploration",
      insight:
        "You seem drawn to business ideas, but the number of open options may be making focus harder. Reducing the scope could help.",
      directions: ["Product / Business", "Exploration first"],
      gaps: ["focus", "clarity"],
      firstAction:
        "Pick one product you use often and write down one problem it solves and one reason that interests you.",
    },
  },
  {
    id: "case-017",
    story: "I am working now but I feel confused about my next direction",
    output: {
      state: "transition",
      insight:
        "You seem to be in the middle of a transition, where some movement is already there but the direction still needs more shape.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["clarity", "focus", "decision confidence"],
      firstAction:
        "Write down one direction you want to test next and give it 30 focused minutes today.",
    },
  },
  {
    id: "case-018",
    story: "I work already but I feel stuck and low on energy",
    output: {
      state: "stuck",
      insight:
        "It sounds like both energy and momentum are under strain right now. The next step should stay small enough to feel possible.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["energy management", "consistency"],
      firstAction:
        "Choose one very small task you can finish today, do it in 20 minutes, and ignore the rest for now.",
    },
  },
  {
    id: "case-019",
    story: "I am curious about data and product and cannot decide between them",
    output: {
      state: "exploration",
      insight:
        "You seem to have two adjacent interests, which is useful, but comparing them too broadly may be making the decision harder.",
      directions: ["Data Analyst", "Product / Business"],
      gaps: ["decision confidence", "clarity"],
      firstAction:
        "Spend 20 minutes comparing Data Analyst and Product / Business, then write one reason you feel more curious about one of them.",
    },
  },
  {
    id: "case-020",
    story: "I feel overwhelmed and I do not know what to focus on anymore",
    output: {
      state: "overwhelmed",
      insight:
        "Things may feel heavier than usual right now, and the number of open options may be adding pressure. A calmer and smaller next step may help.",
      directions: ["Exploration first", "Product / Business"],
      gaps: ["clarity", "energy management", "focus"],
      firstAction:
        "Take a 20-minute walk, then write down the one direction that feels least heavy to explore next.",
    },
  },
];
