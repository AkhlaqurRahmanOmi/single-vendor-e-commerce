import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Authentication",
  description: "Sign in to your account or create a new one",
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20">
      {/* Skip to main content link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Skip to main content
      </a>

      {/* Mobile-first responsive container with proper padding */}
      <div className="w-full px-4 py-6 sm:px-6 sm:py-8 md:px-8 lg:px-4">
        {/* Responsive max-width: full on mobile, constrained on larger screens */}
        <div id="main-content" className="w-full max-w-sm sm:max-w-md mx-auto">
          {children}
        </div>
      </div>
    </div>
  )
}