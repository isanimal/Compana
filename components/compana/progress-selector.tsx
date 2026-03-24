"use client"

import { CheckCircle2 } from "lucide-react"

import { cn } from "@/lib/utils"

export type ProgressStatus = "Not started" | "Trying" | "Done"

const progressOptions: ProgressStatus[] = ["Not started", "Trying", "Done"]

interface ProgressSelectorProps {
  value: ProgressStatus
  onChange: (value: ProgressStatus) => void
  label?: string
  helperText?: string
}

export function ProgressSelector({
  value,
  onChange,
  label = "Progress",
  helperText = "Choose what feels true right now. This is only to help you keep track of one step at a time.",
}: ProgressSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-2xl font-semibold text-slate-900">{label}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-600">{helperText}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {progressOptions.map((option) => {
          const isSelected = value === option

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "rounded-3xl border px-4 py-4 text-left transition-all",
                isSelected
                  ? "border-sky-200 bg-sky-50 shadow-[0_12px_32px_-24px_rgba(59,130,246,0.6)]"
                  : "border-slate-200 bg-slate-50/70 hover:border-sky-100 hover:bg-white"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-slate-700">{option}</span>
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full border transition-all",
                    isSelected
                      ? "border-sky-600 bg-sky-600 text-white"
                      : "border-slate-300 bg-white text-transparent"
                  )}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
