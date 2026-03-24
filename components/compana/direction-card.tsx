import { Compass } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DirectionCardProps {
  title: string
  description: string
}

export function DirectionCard({ title, description }: DirectionCardProps) {
  return (
    <Card className="border-slate-200 bg-slate-50/70">
      <CardHeader className="px-5 pt-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
            <Compass className="h-4.5 w-4.5" />
          </div>
          <CardTitle className="text-lg font-semibold text-slate-900">
            {title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <p className="text-sm leading-7 text-slate-600">{description}</p>
      </CardContent>
    </Card>
  )
}
