const SIGNAL_TAXONOMY = {
  lack_of_direction: {
    description:
      "The user feels unclear about where to begin, what to focus on, or which direction makes the most sense right now.",
    keywords: [
      "lost",
      "confused",
      "unclear",
      "direction",
      "focus",
      "start",
      "begin",
      "stuck",
      "unsure",
      "which path",
    ],
    examplePhrases: [
      "i don't know where to start",
      "i do not know what to focus on",
      "i feel lost",
      "everything feels unclear right now",
      "i am not sure which direction to choose",
    ],
  },
  overthinking: {
    description:
      "The user is spending too much time thinking, researching, or planning, and not enough time moving into a small action.",
    keywords: [
      "overthinking",
      "thinking too much",
      "researching",
      "planning",
      "analyzing",
      "hesitating",
      "stuck in my head",
      "too much information",
      "can't decide",
      "keep thinking",
    ],
    examplePhrases: [
      "i think too much before starting",
      "i keep researching but still do nothing",
      "i am stuck in my head",
      "i keep planning and not moving",
      "there is too much information and i freeze",
    ],
  },
  fear_of_wrong_choice: {
    description:
      "The user is hesitant because they are afraid of making the wrong decision or committing to a path that may not work out.",
    keywords: [
      "afraid",
      "fear",
      "wrong choice",
      "wrong decision",
      "choose wrong",
      "regret",
      "mistake",
      "commit",
      "risk",
      "doubt",
    ],
    examplePhrases: [
      "i am afraid of choosing the wrong path",
      "what if i make the wrong decision",
      "i do not want to regret my choice",
      "i am scared to commit to one direction",
      "i keep doubting whether i will choose wrong",
    ],
  },
  inconsistency: {
    description:
      "The user can start, but struggles to keep going steadily or maintain momentum over time.",
    keywords: [
      "inconsistent",
      "consistent",
      "momentum",
      "discipline",
      "routine",
      "stop",
      "restart",
      "procrastinate",
      "hard to keep going",
      "fall off",
    ],
    examplePhrases: [
      "i can't stay consistent",
      "i start and then stop again",
      "i lose momentum very quickly",
      "it is hard for me to keep going",
      "i keep restarting instead of continuing",
    ],
  },
  low_energy: {
    description:
      "The user feels mentally or physically low on energy, which makes progress feel heavier and harder to sustain.",
    keywords: [
      "tired",
      "drained",
      "exhausted",
      "burnout",
      "burned out",
      "low energy",
      "fatigue",
      "overwhelmed",
      "heavy",
      "no energy",
    ],
    examplePhrases: [
      "i feel tired all the time",
      "i think i am burned out",
      "everything feels heavy right now",
      "i have low energy and cannot focus",
      "i feel overwhelmed and drained",
    ],
  },
};

module.exports = SIGNAL_TAXONOMY;
