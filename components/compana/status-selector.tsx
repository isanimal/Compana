"use client"

import { cn } from "@/lib/utils"

export type ProgressStatus = "not-started" | "trying" | "done"

interface StatusOption {
  value: ProgressStatus
  label: string
}

const defaultOptions: StatusOption[] = [
  { value: "not-started", label: "Not started" },
  { value: "trying", label: "Trying" },
  { value: "done", label: "Done" },
]

interface StatusSelectorProps {
  value: ProgressStatus
  onChange: (status: ProgressStatus) => void
  options?: StatusOption[]
  label?: string
  className?: string
}

export function StatusSelector({
  value,
  onChange,
  options = defaultOptions,
  label = "Track your progress",
  className,
}: StatusSelectorProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {label && (
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              value === option.value
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-accent-foreground hover:bg-accent/80"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
