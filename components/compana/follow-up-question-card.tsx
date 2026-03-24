import { Check } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface FollowUpOption {
  value: string
  label: string
}

interface FollowUpQuestionCardProps {
  questionNumber?: number
  title: string
  description?: string
  options: FollowUpOption[]
  selectedValue?: string
  onSelect: (value: string) => void
}

export function FollowUpQuestionCard({
  questionNumber,
  title,
  description,
  options,
  selectedValue,
  onSelect,
}: FollowUpQuestionCardProps) {
  return (
    <Card className="border-sky-100 bg-white shadow-[0_20px_60px_-42px_rgba(76,110,245,0.24)]">
      <CardHeader className="space-y-3 px-6 pt-7 md:px-8">
        {questionNumber ? (
          <p className="text-sm font-medium text-sky-700">Question {questionNumber}</p>
        ) : null}
        <CardTitle className="text-balance text-2xl font-semibold text-slate-900 md:text-3xl">
          {title}
        </CardTitle>
        {description ? (
          <p className="text-sm leading-7 text-slate-600">{description}</p>
        ) : null}
      </CardHeader>

      <CardContent className="grid gap-3 px-6 pb-7 md:grid-cols-2 md:px-8">
        {options.map((option) => {
          const isSelected = selectedValue === option.value

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelect(option.value)}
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
      </CardContent>
    </Card>
  )
}
