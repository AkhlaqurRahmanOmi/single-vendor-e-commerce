"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AuthCard } from "@/components/auth/auth-card"
import { LoginForm } from "@/components/auth/login-form"
import { FormToggle } from "@/components/auth/form-toggle"
import { useAuth } from "@/hooks/useAuth"
import { type LoginFormData } from "@/lib/validations/auth"

function LoginContent() {
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login, isLoading } = useAuth()

  // Check for success message and error in URL params
  useEffect(() => {
    const message = searchParams.get('message')
    const errorParam = searchParams.get('error')

    if (message) {
      setSuccessMessage(message)
    }

    if (errorParam === 'insufficient_permissions') {
      setError('Access denied. Admin privileges required to access this area.')
    }
  }, [searchParams])

  const handleLogin = async (data: LoginFormData) => {
    try {
      setError(null)
      await login(data)
      
      // Get redirect URL from query params or default to admin dashboard
      const redirectTo = searchParams.get('redirect') || '/admin'
      router.push(redirectTo)
    } catch (error: any) {
      console.error("Login failed:", error)
      setError(error.message || "Login failed. Please try again.")
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to your account to continue"
      footer={
        <FormToggle
          currentPage="login"
          loginHref="/auth/login"
          registerHref="/auth/register"
        />
      }
    >
      {error && (
        <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}
      {successMessage && (
        <div className="mb-4 p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
          {successMessage}
        </div>
      )}
      <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
    </AuthCard>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <LoginContent />
    </Suspense>
  )
}