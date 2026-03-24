"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Option {
  value: string
  label: string
}

interface QuestionCardProps {
  questionNumber: number
  question: string
  options: Option[]
  selectedValue?: string
  onSelect: (value: string) => void
  className?: string
}

export function QuestionCard({
  questionNumber,
  question,
  options,
  selectedValue,
  onSelect,
  className,
}: QuestionCardProps) {
  return (
    <div className={cn("w-full max-w-lg", className)}>
      {/* Question Header */}
      <div className="mb-8 text-center">
        <p className="mb-2 text-sm text-muted-foreground">
          Question {questionNumber}
        </p>
        <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {question}
        </h1>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {options.map((option) => {
          const isSelected = selectedValue === option.value
          return (
            <button
              key={option.value}
              onClick={() => onSelect(option.value)}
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
  )
}
