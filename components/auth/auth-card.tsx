import * as React from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface AuthCardProps {
  title: string
  description: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

export function AuthCard({ title, description, children, footer, className }: AuthCardProps) {
  const headingId = React.useId()
  const descriptionId = React.useId()

  return (
    <Card 
      className={cn(
        // Full width on mobile, max width constraint on larger screens
        "w-full max-w-[var(--auth-container-max-width)] mx-auto",
        // Mobile-first responsive padding: 16px mobile, 20px tablet, 24px desktop
        "p-4 sm:p-5 lg:p-6",
        // Enhanced shadow and border for better visual hierarchy
        "shadow-lg border-border/50",
        // Ensure touch-friendly spacing on mobile
        "space-y-1",
        className
      )}
      role="main"
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
    >
      <CardHeader className="space-y-3 text-center pb-6 px-0">
        <CardTitle 
          id={headingId}
          className="text-xl sm:text-2xl font-semibold tracking-tight"
        >
          {title}
        </CardTitle>
        <CardDescription 
          id={descriptionId}
          className="text-sm sm:text-base text-muted-foreground leading-relaxed"
        >
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="px-0 space-y-4">
        {children}
      </CardContent>
      
      {footer && (
        <CardFooter className="pt-6 px-0 justify-center">
          <nav aria-label="Authentication navigation">
            {footer}
          </nav>
        </CardFooter>
      )}
    </Card>
  )
}