"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  Lightbulb,
  Compass,
  Sprout,
  Sparkles,
  ArrowRight,
} from "lucide-react"
import {
  PageWrapper,
  LoadingState,
  EmptyState,
  SectionHeader,
} from "@/components/compana"
import {
  getAnswers,
  generateResult,
  saveProgress,
  getProgress,
  type Result,
} from "@/lib/compana-data"

type ProgressStatus = "not-started" | "trying" | "done"

const progressOptions: { value: ProgressStatus; label: string }[] = [
  { value: "not-started", label: "Not started" },
  { value: "trying", label: "Trying" },
  { value: "done", label: "Done" },
]

export default function ResultPage() {
  const router = useRouter()
  const [progressStatus, setProgressStatus] = useState<ProgressStatus>("not-started")
  const [result, setResult] = useState<Result | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasAnswers, setHasAnswers] = useState(true)

  useEffect(() => {
    const answers = getAnswers()
    
    if (!answers) {
      setHasAnswers(false)
      setIsLoading(false)
      return
    }

    // TODO: Replace with API call
    const generatedResult = generateResult(answers)
    setResult(generatedResult)
    
    const savedProgress = getProgress() as ProgressStatus
    if (savedProgress) {
      setProgressStatus(savedProgress)
    }
    
    setIsLoading(false)
  }, [])

  function handleProgressChange(status: ProgressStatus) {
    setProgressStatus(status)
    saveProgress(status)
  }

  function handleNextStep() {
    if (progressStatus === "done" || progressStatus === "trying") {
      router.push("/next-step")
    }
  }

  if (isLoading) {
    return <LoadingState message="Preparing your personalized insight..." />
  }

  if (!hasAnswers) {
    return (
      <EmptyState
        title="No reflection found"
        message="Complete the reflection questions first to see your personalized results."
        actionLabel="Start reflection"
        actionHref="/start"
      />
    )
  }

  if (!result) {
    return (
      <EmptyState
        title="Something went wrong"
        message="We could not generate your results. Please try again."
        actionLabel="Try again"
        actionHref="/start"
      />
    )
  }

  return (
    <PageWrapper
      backHref="/"
      backLabel="Compana"
      footerMessage="Take your time. There is no rush."
    >
      {/* Insight Section */}
      <section className="text-center">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Lightbulb className="h-6 w-6 text-primary" />
        </div>
        <h1 className="mb-4 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Your Insight
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
          {result.insight}
        </p>
      </section>

      {/* Direction Section */}
      <section>
        <SectionHeader icon={Compass} title="Possible directions" />
        <div className="grid gap-4 sm:grid-cols-2">
          {result.directions.map((direction, index) => (
            <Card key={index} className="border-border">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{direction.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription>{direction.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gap Awareness Section */}
      <section>
        <SectionHeader
          icon={Sprout}
          title="Areas to grow"
          description="These are not weaknesses — just starting points for your journey."
        />
        <div className="space-y-3">
          {result.gaps.map((gap, index) => (
            <Card key={index} className="border-border">
              <CardContent className="flex items-start gap-4 py-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-foreground">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-foreground">{gap.title}</p>
                  <p className="text-sm text-muted-foreground">{gap.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* First Action Section */}
      <section>
        <Card className="border-2 border-primary bg-primary/5">
          <CardHeader>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Your first step</span>
            </div>
            <CardTitle className="text-xl">{result.firstAction.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-pretty leading-relaxed text-foreground">
              {result.firstAction.description}
            </p>

            {/* Progress Status Selector */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground">
                Track your progress
              </p>
              <div className="flex flex-wrap gap-2">
                {progressOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleProgressChange(option.value)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-all",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      progressStatus === option.value
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-accent-foreground hover:bg-accent/80"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA */}
      <section className="pt-4 text-center">
        <p className="mb-4 text-muted-foreground">
          {progressStatus === "not-started"
            ? "Start your first step to unlock what comes next."
            : "Ready to continue your journey?"}
        </p>
        <Button
          size="lg"
          className="gap-2 rounded-full px-8"
          disabled={progressStatus === "not-started"}
          onClick={handleNextStep}
        >
          Show me the next step
          <ArrowRight className="h-4 w-4" />
        </Button>
      </section>
    </PageWrapper>
  )
}
