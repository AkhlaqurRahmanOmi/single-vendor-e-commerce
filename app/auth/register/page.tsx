"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AuthCard } from "@/components/auth/auth-card"
import { RegisterForm } from "@/components/auth/register-form"
import { FormToggle } from "@/components/auth/form-toggle"
import { apiClient } from "@/lib/api-client"
import { type RegisterFormData } from "@/lib/validations/auth"

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleRegister = async (data: RegisterFormData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Call registration API
      const response = await apiClient.post('/auth/register', {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
      })
      
      if (response.success) {
        setSuccess(true)
        // Redirect to login page after successful registration
        setTimeout(() => {
          router.push('/auth/login?message=Registration successful. Please sign in.')
        }, 2000)
      } else {
        throw new Error('Registration failed. Please try again.')
      }
    } catch (error: any) {
      console.error("Registration failed:", error)
      
      if (error.response?.status === 409) {
        setError("An account with this email already exists. Please use a different email or sign in.")
      } else if (error.response?.status === 400) {
        setError("Invalid registration data. Please check your information and try again.")
      } else {
        setError(error.message || "Registration failed. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard
      title="Create your account"
      description="Sign up to get started with your new account"
      footer={
        <FormToggle
          currentPage="register"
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
      {success && (
        <div className="mb-4 p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
          Registration successful! Redirecting to login page...
        </div>
      )}
      <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
    </AuthCard>
  )
}