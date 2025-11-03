import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface FormToggleProps {
  currentPage: 'login' | 'register'
  loginHref: string
  registerHref: string
}

export function FormToggle({ currentPage, loginHref, registerHref }: FormToggleProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base text-muted-foreground text-center">
      {currentPage === 'login' ? (
        <>
          <span className="leading-relaxed">Don't have an account?</span>
          <Link
            href={registerHref}
            className={cn(
              "font-medium text-primary underline-offset-4 hover:underline",
              "transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "rounded-sm px-2 py-1", // Larger touch target
              "inline-block min-h-[44px] sm:min-h-auto", // Touch-friendly minimum height on mobile
              "flex items-center justify-center sm:inline-flex"
            )}
            aria-label="Go to sign up page to create a new account"
          >
            Sign up
          </Link>
        </>
      ) : (
        <>
          <span className="leading-relaxed">Already have an account?</span>
          <Link
            href={loginHref}
            className={cn(
              "font-medium text-primary underline-offset-4 hover:underline",
              "transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "rounded-sm px-2 py-1", // Larger touch target
              "inline-block min-h-[44px] sm:min-h-auto", // Touch-friendly minimum height on mobile
              "flex items-center justify-center sm:inline-flex"
            )}
            aria-label="Go to sign in page to access your existing account"
          >
            Sign in
          </Link>
        </>
      )}
    </div>
  )
}