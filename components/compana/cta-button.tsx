import Link from "next/link"
import { Button, type ButtonProps } from "@/components/ui/button"
import { ArrowRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface CTAButtonProps extends Omit<ButtonProps, "asChild"> {
  children: React.ReactNode
  href?: string
  icon?: LucideIcon
  showIcon?: boolean
  className?: string
}

export function CTAButton({
  children,
  href,
  icon: Icon = ArrowRight,
  showIcon = true,
  className,
  size = "lg",
  ...props
}: CTAButtonProps) {
  const buttonContent = (
    <>
      {children}
      {showIcon && <Icon className="h-4 w-4" />}
    </>
  )

  if (href) {
    return (
      <Button
        asChild
        size={size}
        className={cn("gap-2 rounded-full px-8", className)}
        {...props}
      >
        <Link href={href}>{buttonContent}</Link>
      </Button>
    )
  }

  return (
    <Button
      size={size}
      className={cn("gap-2 rounded-full px-8", className)}
      {...props}
    >
      {buttonContent}
    </Button>
  )
}

// CTA Section wrapper for consistent layout
interface CTASectionProps {
  message?: string
  footerMessage?: string
  children: React.ReactNode
  className?: string
}

export function CTASection({
  message,
  footerMessage,
  children,
  className,
}: CTASectionProps) {
  return (
    <>
      <section className={cn("pt-4 text-center", className)}>
        {message && <p className="mb-4 text-muted-foreground">{message}</p>}
        {children}
      </section>
      {footerMessage && (
        <footer className="border-t border-border px-6 py-4 text-center">
          <p className="text-sm text-muted-foreground">{footerMessage}</p>
        </footer>
      )}
    </>
  )
}
