"use client"

import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"

interface PageWrapperProps {
  children: React.ReactNode
  backHref?: string
  backLabel?: string
  rightContent?: React.ReactNode
  footerMessage?: string
  className?: string
  showHeader?: boolean
  showFooter?: boolean
}

export function PageWrapper({
  children,
  backHref = "/",
  backLabel = "Compana",
  rightContent,
  footerMessage,
  className,
  showHeader = true,
  showFooter = true,
}: PageWrapperProps) {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      {showHeader && (
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <Link
            href={backHref}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            {backLabel}
          </Link>
          {rightContent && <div>{rightContent}</div>}
        </header>
      )}

      <div className={cn("flex-1 px-6 py-8 md:py-12", className)}>
        <div className="mx-auto max-w-2xl space-y-8">{children}</div>
      </div>

      {showFooter && footerMessage && (
        <footer className="border-t border-border px-6 py-4 text-center">
          <p className="text-sm text-muted-foreground">{footerMessage}</p>
        </footer>
      )}
    </main>
  )
}
