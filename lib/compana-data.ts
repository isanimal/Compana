// Compana Data Layer
// This file contains mock data and utility functions for the Compana flow.
// Replace mock data generators with API calls when connecting to a backend.

export interface UserAnswers {
  situation?: string
  stuck?: string
  "drawn-to"?: string
  feeling?: string
}

export interface Direction {
  title: string
  description: string
}

export interface Gap {
  title: string
  description: string
}

export interface ActionStep {
  title: string
  description: string
}

export interface Result {
  insight: string
  directions: Direction[]
  gaps: Gap[]
  firstAction: ActionStep
}

export interface NextStepData {
  previousAction: {
    title: string
    description: string
    status: "not-started" | "trying" | "done"
  }
  reflection: {
    summary: string
  }
  nextInsight: string
  nextGap: Gap
  nextAction: ActionStep
}

// Storage keys
const ANSWERS_KEY = "compana-answers"
const PROGRESS_KEY = "compana-progress"

// Save answers to sessionStorage
export function saveAnswers(answers: UserAnswers): void {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(answers))
  }
}

// Get answers from sessionStorage
export function getAnswers(): UserAnswers | null {
  if (typeof window === "undefined") return null
  const stored = sessionStorage.getItem(ANSWERS_KEY)
  return stored ? JSON.parse(stored) : null
}

// Save progress status
export function saveProgress(status: string): void {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(PROGRESS_KEY, status)
  }
}

// Get progress status
export function getProgress(): string {
  if (typeof window === "undefined") return "not-started"
  return sessionStorage.getItem(PROGRESS_KEY) || "not-started"
}

// Clear all stored data
export function clearData(): void {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(ANSWERS_KEY)
    sessionStorage.removeItem(PROGRESS_KEY)
  }
}

/**
 * Generate result based on user answers (MOCK)
 * 
 * TODO: Replace with API call
 * Example: 
 *   const response = await fetch('/api/generate-result', {
 *     method: 'POST',
 *     body: JSON.stringify(answers)
 *   })
 *   return response.json()
 */
export function generateResult(answers: UserAnswers): Result {
  // Mock logic based on answers
  const isDataOriented = answers["drawn-to"] === "data"
  const isTechOriented = answers["drawn-to"] === "technology"
  const isBusinessOriented = answers["drawn-to"] === "business-product"
  const isUnsure = answers["drawn-to"] === "dont-know"

  let insight = ""
  if (answers.stuck === "dont-know-start") {
    insight = "You seem to be in an exploration phase. Right now, you may not need more information — you may need clearer direction."
  } else if (answers.stuck === "too-many-choices") {
    insight = "Having many interests is a strength, not a weakness. The key is not to choose perfectly, but to choose one thing to try first."
  } else if (answers.stuck === "afraid-wrong-choice") {
    insight = "The fear of making the wrong choice often keeps us from making any choice at all. Remember: most decisions are reversible."
  } else {
    insight = "You have learned a lot, but knowledge without action can feel heavy. It is time to apply what you know in a small, safe way."
  }

  const directions: Direction[] = []
  if (isDataOriented || isUnsure) {
    directions.push({
      title: "Data Analyst",
      description: "Working with numbers, patterns, and insights",
    })
  }
  if (isTechOriented || isUnsure) {
    directions.push({
      title: "Software Developer",
      description: "Building tools and solving problems with code",
    })
  }
  if (isBusinessOriented || isUnsure) {
    directions.push({
      title: "Product / Business",
      description: "Shaping ideas into real solutions",
    })
  }
  if (directions.length === 0) {
    directions.push(
      { title: "Data Analyst", description: "Working with numbers, patterns, and insights" },
      { title: "Product / Business", description: "Shaping ideas into real solutions" }
    )
  }

  const gaps: Gap[] = [
    {
      title: "Basic data handling",
      description: "Comfort with spreadsheets and simple analysis",
    },
    {
      title: "Problem solving",
      description: "Breaking down challenges into smaller steps",
    },
    {
      title: "Confidence in starting",
      description: "Taking the first step without overthinking",
    },
  ]

  let firstAction: ActionStep
  if (isDataOriented) {
    firstAction = {
      title: "Explore a simple spreadsheet task",
      description: "Spend 1 hour in Excel or Google Sheets exploring basic data tasks, then write a short summary of what you enjoyed and what felt difficult.",
    }
  } else if (isTechOriented) {
    firstAction = {
      title: "Run your first small program",
      description: "Spend 30 minutes following a beginner coding tutorial in any language. Focus on getting one small program to run successfully.",
    }
  } else if (isBusinessOriented) {
    firstAction = {
      title: "Practice product thinking",
      description: "Pick one product you use daily and write down 3 things you would improve about it. This is product thinking in action.",
    }
  } else {
    firstAction = {
      title: "Explore a simple spreadsheet task",
      description: "Spend 1 hour in Excel or Google Sheets exploring basic data tasks, then write a short summary of what you enjoyed and what felt difficult.",
    }
  }

  return { insight, directions, gaps, firstAction }
}

/**
 * Generate next step data based on progress (MOCK)
 * 
 * TODO: Replace with API call
 * Example:
 *   const response = await fetch('/api/generate-next-step', {
 *     method: 'POST',
 *     body: JSON.stringify({ answers, previousAction, progress })
 *   })
 *   return response.json()
 */
export function generateNextStep(answers: UserAnswers, previousAction: ActionStep): NextStepData {
  return {
    previousAction: {
      title: previousAction.title,
      description: previousAction.description,
      status: "done",
    },
    reflection: {
      summary: "You mentioned enjoying the pattern recognition in data, but found formula syntax challenging. This tells us you likely think visually and might benefit from more structured, step-by-step learning approaches.",
    },
    nextInsight: "Your curiosity about patterns suggests analytical thinking is natural for you. The challenge with syntax is common — it often means you learn best by doing, not memorizing.",
    nextGap: {
      title: "Structured practice with formulas",
      description: "Building comfort through repetition in small, low-stakes environments rather than jumping into complex projects.",
    },
    nextAction: {
      title: "Learn 3 essential formulas",
      description: "Spend 30 minutes on a beginner spreadsheet tutorial (like Google Sheets basics). Focus on just 3 formulas: SUM, AVERAGE, and COUNT. Write down one real-life example where you could use each.",
    },
  }
}
