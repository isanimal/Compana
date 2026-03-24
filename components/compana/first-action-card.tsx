import { Footprints } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface FirstActionCardProps {
  title?: string
  action: string
  note?: string
}

export function FirstActionCard({
  title = "Start here",
  action,
  note = "One clear action is enough for now. You do not need to solve the whole path today.",
}: FirstActionCardProps) {
  return (
    <Card className="border-0 bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_55%,#334155_100%)] text-white shadow-[0_28px_80px_-40px_rgba(15,23,42,0.7)]">
      <CardHeader className="px-6 pt-8 md:px-8">
        <div className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-sky-100">
          First Action
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-sky-100">
            <Footprints className="h-5 w-5" />
          </div>
          <CardTitle className="text-3xl font-semibold tracking-tight md:text-4xl">
            {title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="px-6 pb-8 md:px-8">
        <p className="max-w-3xl text-lg leading-8 text-slate-100">{action}</p>
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-200">
          {note}
        </div>
      </CardContent>
    </Card>
  )
}
