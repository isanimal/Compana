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
import {
  CheckCircle2,
  MessageSquare,
  Lightbulb,
  Sprout,
  Sparkles,
  ArrowRight,
  RotateCcw,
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
  generateNextStep,
  clearData,
  type NextStepData,
} from "@/lib/compana-data"

export default function NextStepPage() {
  const router = useRouter()
  const [nextStepData, setNextStepData] = useState<NextStepData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasAnswers, setHasAnswers] = useState(true)
  const [isCompleting, setIsCompleting] = useState(false)

  useEffect(() => {
    const answers = getAnswers()

    if (!answers) {
      setHasAnswers(false)
      setIsLoading(false)
      return
    }

    // TODO: Replace with API call
    const result = generateResult(answers)
    const nextStep = generateNextStep(answers, result.firstAction)
    setNextStepData(nextStep)
    setIsLoading(false)
  }, [])

  function handleComplete() {
    setIsCompleting(true)
    // Simulate a brief delay for feedback
    setTimeout(() => {
      // TODO: Replace with API call to mark step as complete
      // For demo, we show a success state then redirect
      router.push("/result")
    }, 800)
  }

  function handleStartOver() {
    clearData()
    router.push("/start")
  }

  if (isLoading) {
    return <LoadingState message="Preparing your next step..." />
  }

  if (!hasAnswers) {
    return (
      <EmptyState
        title="No progress found"
        message="Complete the reflection and your first step to see what comes next."
        actionLabel="Start reflection"
        actionHref="/start"
      />
    )
  }

  if (!nextStepData) {
    return (
      <EmptyState
        title="Something went wrong"
        message="We could not generate your next step. Please try again."
        actionLabel="Go back"
        actionHref="/result"
      />
    )
  }

  return (
    <PageWrapper
      backHref="/result"
      backLabel="Back to results"
      footerMessage="Progress is not always visible. Trust the process."
    >
      {/* Page Title */}
      <section className="text-center">
        <h1 className="mb-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Your Next Step
        </h1>
        <p className="text-muted-foreground">
          One step at a time. You are making progress.
        </p>
      </section>

      {/* Previous Action - Completed */}
      <section>
        <Card className="border-border bg-accent/30">
          <CardContent className="flex items-start gap-4 py-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <p className="font-medium text-foreground">
                  {nextStepData.previousAction.title}
                </p>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  Completed
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {nextStepData.previousAction.description}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Reflection Summary */}
      <section>
        <SectionHeader icon={MessageSquare} title="What we learned" />
        <Card className="border-border">
          <CardContent className="py-4">
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {nextStepData.reflection.summary}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Next Insight */}
      <section>
        <SectionHeader icon={Lightbulb} title="New insight" />
        <Card className="border-border">
          <CardContent className="py-4">
            <p className="text-pretty leading-relaxed text-foreground">
              {nextStepData.nextInsight}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Next Gap */}
      <section>
        <SectionHeader icon={Sprout} title="Area to focus on" />
        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{nextStepData.nextGap.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <CardDescription className="leading-relaxed">
              {nextStepData.nextGap.description}
            </CardDescription>
          </CardContent>
        </Card>
      </section>

      {/* Next Action */}
      <section>
        <Card className="border-2 border-primary bg-primary/5">
          <CardHeader>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Your focus</span>
            </div>
            <CardTitle className="text-xl">{nextStepData.nextAction.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-pretty leading-relaxed text-foreground">
              {nextStepData.nextAction.description}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* CTA */}
      <section className="space-y-4 pt-4 text-center">
        <p className="text-sm text-muted-foreground">
          Mark this step as done when you are ready for the next one.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            size="lg"
            className="gap-2 rounded-full px-8"
            onClick={handleComplete}
            disabled={isCompleting}
          >
            {isCompleting ? (
              "Saving..."
            ) : (
              <>
                I completed this step
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="gap-2 text-muted-foreground"
            onClick={handleStartOver}
          >
            <RotateCcw className="h-4 w-4" />
            Start over
          </Button>
        </div>
      </section>
    </PageWrapper>
  )
}
