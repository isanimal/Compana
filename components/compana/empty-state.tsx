import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Compass, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
  title?: string
  message?: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

export function EmptyState({
  title = "Nothing here yet",
  message = "Start your reflection to see your personalized results.",
  actionLabel = "Start reflection",
  actionHref = "/start",
  className,
}: EmptyStateProps) {
  return (
    <main
      className={cn(
        "flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6",
        className
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent">
        <Compass className="h-8 w-8 text-muted-foreground" />
      </div>
      <div className="max-w-sm text-center">
        <h1 className="mb-2 text-xl font-semibold text-foreground">{title}</h1>
        <p className="text-muted-foreground">{message}</p>
      </div>
      <Button asChild className="mt-2 gap-2 rounded-full px-6">
        <Link href={actionHref}>
          {actionLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </main>
  )
}
