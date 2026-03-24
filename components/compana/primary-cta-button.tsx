import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button, type ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PrimaryCTAButtonProps extends Omit<ButtonProps, "asChild"> {
  children: React.ReactNode
  href?: string
  showIcon?: boolean
}

export function PrimaryCTAButton({
  children,
  href,
  showIcon = true,
  className,
  ...props
}: PrimaryCTAButtonProps) {
  const content = (
    <>
      {children}
      {showIcon ? <ArrowRight className="ml-2 h-4 w-4" /> : null}
    </>
  )

  if (href) {
    return (
      <Button
        asChild
        className={cn(
          "rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800",
          className
        )}
        {...props}
      >
        <Link href={href}>{content}</Link>
      </Button>
    )
  }

  return (
    <Button
      className={cn(
        "rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800",
        className
      )}
      {...props}
    >
      {content}
    </Button>
  )
}
