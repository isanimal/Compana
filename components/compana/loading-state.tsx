import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface LoadingStateProps {
  message?: string
  className?: string
}

export function LoadingState({
  message = "Loading...",
  className,
}: LoadingStateProps) {
  return (
    <main
      className={cn(
        "flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6",
        className
      )}
    >
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-center text-muted-foreground">{message}</p>
    </main>
  )
}
