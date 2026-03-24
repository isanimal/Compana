"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { saveAnswers, type UserAnswers } from "@/lib/compana-data"

interface Question {
  id: string
  question: string
  options: { value: string; label: string }[]
}

const questions: Question[] = [
  {
    id: "situation",
    question: "What is your current situation?",
    options: [
      { value: "student", label: "Student" },
      { value: "fresh-graduate", label: "Fresh graduate" },
      { value: "working-confused", label: "Working but confused" },
      { value: "in-transition", label: "In transition" },
    ],
  },
  {
    id: "stuck",
    question: "What makes you feel stuck the most?",
    options: [
      { value: "dont-know-start", label: "I don't know where to start" },
      { value: "too-many-choices", label: "I have too many choices" },
      { value: "afraid-wrong-choice", label: "I'm afraid of making the wrong choice" },
      { value: "lost-after-learning", label: "I feel lost even after learning many things" },
    ],
  },
  {
    id: "drawn-to",
    question: "What are you currently more drawn to?",
    options: [
      { value: "data", label: "Data" },
      { value: "technology", label: "Technology" },
      { value: "business-product", label: "Business / Product" },
      { value: "dont-know", label: "I still don't know" },
    ],
  },
  {
    id: "feeling",
    question: "How are you feeling right now?",
    options: [
      { value: "overwhelmed", label: "Overwhelmed" },
      { value: "curious-confused", label: "Curious but confused" },
      { value: "unmotivated", label: "Unmotivated" },
      { value: "ready-unsure", label: "Ready but unsure" },
    ],
  },
]

export default function StartPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = questions[currentStep]
  const totalSteps = questions.length
  const progress = ((currentStep + 1) / totalSteps) * 100
  const isLastStep = currentStep === totalSteps - 1
  const hasCurrentAnswer = answers[currentQuestion.id] !== undefined

  function handleSelect(value: string) {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }))
  }

  function handleBack() {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  function handleNext() {
    if (!hasCurrentAnswer) return

    if (isLastStep) {
      handleSubmit()
    } else {
      setCurrentStep((prev) => prev + 1)
    }
  }

  function handleSubmit() {
    setIsSubmitting(true)
    // Store answers using the data layer
    // TODO: Replace with API call to save answers to database
    saveAnswers(answers as UserAnswers)
    // Brief delay for visual feedback
    setTimeout(() => {
      router.push("/result")
    }, 400)
  }

  return (
    <main className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Compana
        </Link>
        <span className="text-sm text-muted-foreground">
          {currentStep + 1} of {totalSteps}
        </span>
      </header>

      {/* Progress Bar */}
      <div className="px-6">
        <Progress value={progress} className="h-1" />
      </div>

      {/* Question Content */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">
          {/* Question */}
          <div className="mb-8 text-center">
            <p className="mb-2 text-sm text-muted-foreground">
              Question {currentStep + 1}
            </p>
            <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {currentQuestion.question}
            </h1>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option.value
              return (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "group w-full text-left transition-all",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    "rounded-xl"
                  )}
                >
                  <Card
                    className={cn(
                      "border-2 transition-all",
                      isSelected
                        ? "border-primary bg-primary/5"
                        : "border-transparent bg-card hover:border-border hover:bg-accent/50"
                    )}
                  >
                    <CardContent className="flex items-center gap-4 p-4">
                      <div
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                          isSelected
                            ? "border-primary bg-primary"
                            : "border-muted-foreground/30 bg-background"
                        )}
                      >
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-primary-foreground" />
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-base transition-colors",
                          isSelected ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {option.label}
                      </span>
                    </CardContent>
                  </Card>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-t border-border px-6 py-4">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <Button
            onClick={handleNext}
            disabled={!hasCurrentAnswer || isSubmitting}
            className="gap-2 rounded-full px-6"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Preparing...
              </>
            ) : isLastStep ? (
              <>
                See my first step
                <Check className="h-4 w-4" />
              </>
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </main>
  )
}
