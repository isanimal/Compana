"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

const STORY_STORAGE_KEY = "compana-story"

export default function StoryPage() {
  const router = useRouter()
  const [story, setStory] = useState("")

  const trimmedStory = story.trim()
  const characterCount = story.length
  const canContinue = trimmedStory.length > 0

  const guidance = useMemo(() => {
    if (characterCount === 0) {
      return "A few honest sentences are enough. You do not need to explain everything perfectly."
    }

    if (characterCount < 80) {
      return "You can keep it short. Just share what feels unclear right now."
    }

    if (characterCount < 240) {
      return "This is enough to start. Clear and simple is good."
    }

    return "You have shared enough. The next step can help bring structure to it."
  }, [characterCount])

  function handleContinue() {
    if (!canContinue) return

    sessionStorage.setItem(STORY_STORAGE_KEY, trimmedStory)
    router.push("/start")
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
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>

          <p className="text-sm text-slate-400">Step 1 of 3</p>
        </div>

        <div className="flex flex-1 items-center justify-center py-10 md:py-14">
          <Card className="w-full max-w-3xl border-sky-100 bg-white shadow-[0_24px_80px_-48px_rgba(76,110,245,0.28)]">
            <CardHeader className="space-y-4 px-6 pt-8 md:px-8 md:pt-10">
              <div className="inline-flex w-fit rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-medium tracking-[0.18em] text-sky-700 uppercase">
                Your Story
              </div>
              <CardTitle className="text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                What has been on your mind lately?
              </CardTitle>
              <p className="max-w-2xl text-pretty text-base leading-8 text-slate-600">
                Write 1 to 3 short sentences about what you&apos;re currently
                confused about.
              </p>
            </CardHeader>

            <CardContent className="px-6 pb-8 md:px-8 md:pb-10">
              <div className="space-y-4">
                <Textarea
                  value={story}
                  onChange={(event) => setStory(event.target.value)}
                  placeholder="Maybe you have too many directions in mind. Maybe you want to begin, but nothing feels clear enough yet."
                  className="min-h-48 resize-none rounded-3xl border-sky-100 bg-slate-50/70 px-5 py-4 text-base leading-7 text-slate-800 shadow-none placeholder:text-slate-400 focus-visible:border-sky-200 focus-visible:ring-sky-200/50"
                />

                <div className="flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
                  <p className="max-w-2xl leading-6">{guidance}</p>
                  <p className="shrink-0 text-slate-400">{characterCount} characters</p>
                </div>

                <div className="rounded-2xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm leading-6 text-slate-600">
                  You do not need the perfect wording. Just enough for Compana
                  to understand where you are starting from.
                </div>
              </div>

              <div className="mt-8 flex items-center justify-end">
                <Button
                  onClick={handleContinue}
                  disabled={!canContinue}
                  className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-500"
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
