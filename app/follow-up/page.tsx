"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const FOLLOW_UP_STORAGE_KEY = "compana-follow-up"

const questions = [
  {
    id: "hardestPart",
    label: "Which part feels the hardest right now?",
    options: [
      { value: "starting", label: "starting" },
      { value: "choosing", label: "choosing" },
      { value: "staying-consistent", label: "staying consistent" },
      { value: "trusting-myself", label: "trusting myself" },
    ],
  },
  {
    id: "currentEnergy",
    label: "How would you describe your current energy?",
    options: [
      { value: "overwhelmed", label: "overwhelmed" },
      { value: "curious-but-confused", label: "curious but confused" },
      { value: "tired", label: "tired" },
      { value: "ready-but-unsure", label: "ready but unsure" },
    ],
  },
] as const

export default function FollowUpPage() {
  const router = useRouter()
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const isComplete = questions.every((question) => Boolean(answers[question.id]))

  const helperText = useMemo(() => {
    const answeredCount = questions.filter((question) => answers[question.id]).length

    if (answeredCount === 0) {
      return "A couple of short reflections can help Compana respond with more clarity."
    }

    if (answeredCount === 1) {
      return "One more answer, then Compana can turn this into a clearer first step."
    }

    return "That is enough. You do not need to explain more right now."
  }, [answers])

  function handleSelect(questionId: string, value: string) {
    setAnswers((current) => ({
      ...current,
      [questionId]: value,
    }))
  }

  function handleSubmit() {
    if (!isComplete) return

    sessionStorage.setItem(FOLLOW_UP_STORAGE_KEY, JSON.stringify(answers))
    router.push("/result")
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] px-6 py-8 text-slate-900 md:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col">
        <div className="flex items-center justify-between">
          <Button
            asChild
            variant="ghost"
            className="gap-2 rounded-full px-3 text-slate-500 hover:bg-sky-50 hover:text-slate-900"
          >
            <Link href="/story">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>

          <p className="text-sm text-slate-400">Step 2 of 3</p>
        </div>

        <div className="flex flex-1 items-center justify-center py-10 md:py-14">
          <Card className="w-full max-w-3xl border-sky-100 bg-white shadow-[0_24px_80px_-48px_rgba(76,110,245,0.28)]">
            <CardHeader className="space-y-4 px-6 pt-8 md:px-8 md:pt-10">
              <div className="inline-flex w-fit rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-medium tracking-[0.18em] text-sky-700 uppercase">
                Gentle Follow-Up
              </div>
              <CardTitle className="text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                A little more context can make the next step clearer
              </CardTitle>
              <p className="max-w-2xl text-pretty text-base leading-8 text-slate-600">
                These are not test questions. They simply help Compana
                understand your current state with a bit more shape.
              </p>
            </CardHeader>

            <CardContent className="px-6 pb-8 md:px-8 md:pb-10">
              <div className="space-y-8">
                {questions.map((question, index) => (
                  <section key={question.id} className="space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-sky-700">
                        Question {index + 1}
                      </p>
                      <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
                        {question.label}
                      </h2>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {question.options.map((option) => {
                        const isSelected = answers[question.id] === option.value

                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => handleSelect(question.id, option.value)}
                            className="text-left"
                          >
                            <div
                              className={cn(
                                "rounded-3xl border px-4 py-4 transition-all",
                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200",
                                isSelected
                                  ? "border-sky-200 bg-sky-50 shadow-[0_12px_32px_-24px_rgba(59,130,246,0.6)]"
                                  : "border-slate-200 bg-slate-50/70 hover:border-sky-100 hover:bg-white"
                              )}
                            >
                              <div className="flex items-center justify-between gap-4">
                                <span className="text-sm font-medium capitalize text-slate-700">
                                  {option.label}
                                </span>
                                <span
                                  className={cn(
                                    "flex h-6 w-6 items-center justify-center rounded-full border transition-all",
                                    isSelected
                                      ? "border-sky-600 bg-sky-600 text-white"
                                      : "border-slate-300 bg-white text-transparent"
                                  )}
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </span>
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </section>
                ))}

                <div className="rounded-2xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm leading-6 text-slate-600">
                  {helperText}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-end">
                <Button
                  onClick={handleSubmit}
                  disabled={!isComplete}
                  className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-500"
                >
                  See my result
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
