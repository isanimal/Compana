import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

interface StoryCardProps {
  title?: string
  description?: string
  value: string
  onChange: (value: string) => void
  helperText?: string
  characterCount?: number
  placeholder?: string
  footerNote?: string
}

export function StoryCard({
  title = "What has been on your mind lately?",
  description = "Write 1 to 3 short sentences about what you're currently confused about.",
  value,
  onChange,
  helperText,
  characterCount,
  placeholder = "You can keep it simple. Write what feels unclear, heavy, or hard to begin.",
  footerNote = "You do not need the perfect wording. Just enough to help Compana understand your starting point.",
}: StoryCardProps) {
  return (
    <Card className="w-full border-sky-100 bg-white shadow-[0_24px_80px_-48px_rgba(76,110,245,0.28)]">
      <CardHeader className="space-y-4 px-6 pt-8 md:px-8 md:pt-10">
        <div className="inline-flex w-fit rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-sky-700">
          Your Story
        </div>
        <CardTitle className="text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
          {title}
        </CardTitle>
        <p className="max-w-2xl text-base leading-8 text-slate-600">
          {description}
        </p>
      </CardHeader>

      <CardContent className="space-y-4 px-6 pb-8 md:px-8 md:pb-10">
        <Textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="min-h-48 resize-none rounded-3xl border-sky-100 bg-slate-50/70 px-5 py-4 text-base leading-7 text-slate-800 shadow-none placeholder:text-slate-400 focus-visible:border-sky-200 focus-visible:ring-sky-200/50"
        />

        <div className="flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-6">{helperText}</p>
          {typeof characterCount === "number" && (
            <p className="shrink-0 text-slate-400">{characterCount} characters</p>
          )}
        </div>

        <div className="rounded-2xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm leading-6 text-slate-600">
          {footerNote}
        </div>
      </CardContent>
    </Card>
  )
}
