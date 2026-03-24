import Link from "next/link"
import { ArrowRight, Ear, Footprints, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const humanProblems = [
  {
    title: "Too many choices",
    description:
      "When every option looks possible, it becomes harder to know where to begin.",
  },
  {
    title: "No mentor",
    description:
      "Sometimes you need a calm way to sort your thoughts, even when no one is around to guide you.",
  },
  {
    title: "Overthinking before starting",
    description:
      "You keep trying to figure everything out first, and the first real step keeps moving further away.",
  },
]

const steps = [
  {
    title: "Tell your story",
    description:
      "Start with a short story about what feels unclear right now, in your own words.",
    icon: Ear,
  },
  {
    title: "Understand your state",
    description:
      "Compana reflects your current state with calm structure, so things feel less tangled.",
    icon: Sparkles,
  },
  {
    title: "Take one step",
    description:
      "You get one meaningful next action. Just one step, clear enough to begin.",
    icon: Footprints,
  },
]

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(191,219,254,0.45),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(216,180,254,0.28),_transparent_30%),linear-gradient(to_bottom,_#ffffff,_#f8fbff_55%,_#ffffff)]" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl items-center px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center rounded-full border border-sky-100 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm backdrop-blur">
              Compana
            </div>

            <h1 className="mt-8 text-balance text-5xl font-semibold tracking-tight text-slate-900 md:text-7xl">
              Find Your First Step
            </h1>

            <p className="mt-4 text-lg font-medium text-sky-700 md:text-2xl">
              From Confusion to Clarity
            </p>

            <p className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-8 text-slate-600 md:text-lg">
              Compana helps early career individuals understand their current
              state and take one meaningful step.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-slate-900 px-8 text-white shadow-lg shadow-sky-100 transition hover:bg-slate-800"
              >
                <Link href="/story">
                  Start with your story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <div className="rounded-full border border-sky-100 bg-white/85 px-5 py-3 text-sm text-slate-500 shadow-sm">
                Calm guidance. One action at a time.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700/80">
              A Human Problem
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Feeling stuck does not always mean you need more information
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {humanProblems.map((problem) => (
              <Card
                key={problem.title}
                className="border-sky-100 bg-white shadow-[0_20px_60px_-36px_rgba(59,130,246,0.35)]"
              >
                <CardContent className="p-7">
                  <div className="mb-5 h-2 w-16 rounded-full bg-gradient-to-r from-sky-200 via-violet-200 to-sky-100" />
                  <h3 className="text-xl font-semibold text-slate-900">
                    {problem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {problem.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-10 md:pb-24">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-sky-100 bg-[linear-gradient(180deg,#f8fbff_0%,#ffffff_100%)] px-6 py-10 shadow-[0_25px_80px_-48px_rgba(76,110,245,0.35)] md:px-10 md:py-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700/80">
              How It Works
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              A simple flow designed to feel steady, not overwhelming
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon

              return (
                <div
                  key={step.title}
                  className="rounded-[1.5rem] border border-white/80 bg-white px-6 py-7 text-center shadow-[0_18px_48px_-36px_rgba(15,23,42,0.4)]"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-violet-100 text-slate-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-10 md:pb-28">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-sky-100 bg-white px-6 py-12 text-center shadow-[0_24px_70px_-42px_rgba(125,125,255,0.28)] md:px-10">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700/80">
            Ready When You Are
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Start with a short story. Then take one meaningful step.
          </h2>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-slate-900 px-8 text-white hover:bg-slate-800"
            >
              <Link href="/story">
                Start with your story
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
