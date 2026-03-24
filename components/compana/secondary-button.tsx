import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button, type ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SecondaryButtonProps extends Omit<ButtonProps, "asChild"> {
  children: React.ReactNode
  href?: string
  showBackIcon?: boolean
}

export function SecondaryButton({
  children,
  href,
  showBackIcon = false,
  className,
  ...props
}: SecondaryButtonProps) {
  const content = (
    <>
      {showBackIcon ? <ArrowLeft className="mr-2 h-4 w-4" /> : null}
      {children}
    </>
  )

  if (href) {
    return (
      <Button
        asChild
        variant="ghost"
        className={cn(
          "rounded-full px-3 text-slate-500 hover:bg-sky-50 hover:text-slate-900",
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
      variant="ghost"
      className={cn(
        "rounded-full px-3 text-slate-500 hover:bg-sky-50 hover:text-slate-900",
        className
      )}
      {...props}
    >
      {content}
    </Button>
  )
}
