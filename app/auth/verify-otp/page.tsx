"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AuthCard } from "@/components/auth/auth-card"
import { OtpForm, type OtpFormData } from "@/components/auth/otp-form"
import { apiClient } from "@/lib/api-client"

function VerifyOtpContent() {
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const email = searchParams.get('email')
  const type = searchParams.get('type') || 'registration' // registration, login, password-reset

  // Redirect if no email provided
  useEffect(() => {
    if (!email) {
      router.push('/auth/login')
    }
  }, [email, router])

  const handleVerifyOtp = async (data: OtpFormData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      const response = await apiClient.post('/auth/verify-otp', {
        email,
        otp: data.otp,
        type,
      })
      
      if (response.success) {
        setSuccess(true)
        
        // Handle different verification types
        if (type === 'registration') {
          setTimeout(() => {
            router.push('/auth/login?message=Email verified successfully. Please sign in.')
          }, 2000)
        } else if (type === 'login') {
          // For login OTP, redirect to dashboard
          setTimeout(() => {
            router.push('/admin')
          }, 1000)
        } else {
          // For other types, redirect to login
          setTimeout(() => {
            router.push('/auth/login')
          }, 2000)
        }
      } else {
        throw new Error('OTP verification failed. Please try again.')
      }
    } catch (error: any) {
      console.error("OTP verification failed:", error)
      
      if (error.response?.status === 400) {
        setError("Invalid or expired OTP. Please check your code and try again.")
      } else if (error.response?.status === 429) {
        setError("Too many attempts. Please wait before trying again.")
      } else {
        setError(error.message || "OTP verification failed. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setIsResending(true)
    setError(null)
    
    try {
      const response = await apiClient.post('/auth/resend-otp', {
        email,
        type,
      })
      
      if (response.success) {
        // Show success message briefly
        setError(null)
        // You could show a success toast here
      } else {
        throw new Error('Failed to resend OTP. Please try again.')
      }
    } catch (error: any) {
      console.error("OTP resend failed:", error)
      
      if (error.response?.status === 429) {
        setError("Please wait before requesting another code.")
      } else {
        setError(error.message || "Failed to resend OTP. Please try again.")
      }
    } finally {
      setIsResending(false)
    }
  }

  if (!email) {
    return null // Will redirect in useEffect
  }

  const getTitle = () => {
    switch (type) {
      case 'registration':
        return 'Verify Your Email'
      case 'login':
        return 'Two-Factor Authentication'
      case 'password-reset':
        return 'Reset Your Password'
      default:
        return 'Verify Your Email'
    }
  }

  const getDescription = () => {
    switch (type) {
      case 'registration':
        return 'Please enter the verification code sent to your email to complete your registration.'
      case 'login':
        return 'Please enter the verification code sent to your email to complete your sign in.'
      case 'password-reset':
        return 'Please enter the verification code sent to your email to reset your password.'
      default:
        return 'Please enter the verification code sent to your email.'
    }
  }

  return (
    <AuthCard
      title={getTitle()}
      description={getDescription()}
      footer={
        <div className="text-center">
          <button
            onClick={() => router.push('/auth/login')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Back to Sign In
          </button>
        </div>
      }
    >
      {error && (
        <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
          {type === 'registration' 
            ? 'Email verified successfully! Redirecting to sign in...'
            : type === 'login'
            ? 'Verification successful! Redirecting to dashboard...'
            : 'Verification successful! Redirecting...'
          }
        </div>
      )}
      <OtpForm
        onSubmit={handleVerifyOtp}
        onResend={handleResendOtp}
        isLoading={isLoading}
        isResending={isResending}
        email={email}
      />
    </AuthCard>
  )
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <VerifyOtpContent />
    </Suspense>
  )
}