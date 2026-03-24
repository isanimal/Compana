import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { cn } from "@/lib/utils"

interface AppHeaderProps {
  title?: string
  stepLabel?: string
  backHref?: string
  backLabel?: string
  className?: string
}

export function AppHeader({
  title = "Compana",
  stepLabel,
  backHref = "/",
  backLabel = "Back",
  className,
}: AppHeaderProps) {
  return (
    <header
      className={cn(
        "flex items-center justify-between",
        "rounded-full border border-sky-100 bg-white/90 px-3 py-2 shadow-sm backdrop-blur",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-sky-50 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>
        <span className="hidden text-sm font-medium text-slate-700 sm:inline">
          {title}
        </span>
      </div>

      {stepLabel ? (
        <span className="px-3 text-sm text-slate-400">{stepLabel}</span>
      ) : (
        <span className="px-3 text-sm text-slate-400">{title}</span>
      )}
    </header>
  )
}
