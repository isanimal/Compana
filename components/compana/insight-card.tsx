import { Sparkles } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface InsightCardProps {
  title?: string
  insight: string
  description?: string
}

export function InsightCard({
  title = "Insight",
  insight,
  description,
}: InsightCardProps) {
  return (
    <Card className="border-slate-200 bg-white">
      <CardHeader className="px-6 pt-7 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-2xl font-semibold text-slate-900">
              {title}
            </CardTitle>
            {description ? (
              <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
            ) : null}
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-6 pb-7 md:px-8">
        <p className="max-w-3xl text-lg leading-8 text-slate-700">{insight}</p>
      </CardContent>
    </Card>
  )
}
