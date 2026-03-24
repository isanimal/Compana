import { Card, CardContent } from "@/components/ui/card"

interface GapCardProps {
  text: string
}

export function GapCard({ text }: GapCardProps) {
  return (
    <Card className="border-sky-100 bg-sky-50/60 shadow-none">
      <CardContent className="px-4 py-4">
        <p className="text-sm leading-7 text-slate-700">{text}</p>
      </CardContent>
    </Card>
  )
}
