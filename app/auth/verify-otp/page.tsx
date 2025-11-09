"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AuthCard } from "@/components/auth/auth-card"
import { OtpForm, type OtpFormData } from "@/components/auth/otp-form"
import { apiClient } from "@/lib/api-client"
import { tokenStorage } from "@/lib/token-storage"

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

        // Backend auto-logs in user after OTP verification
        // Store tokens if provided (registration flow)
        if (response.data && response.data.accessToken) {
          const { accessToken, refreshToken, user, roles } = response.data;

          // Store authentication data
          tokenStorage.setTokens(accessToken, refreshToken);
          tokenStorage.setUser(user);
          tokenStorage.setRoles(roles || []);

          // Set cookies for middleware
          if (typeof document !== 'undefined') {
            document.cookie = `auth-token=${accessToken}; path=/; max-age=3600; samesite=strict`;
            document.cookie = `user-data=${JSON.stringify({ roles: (roles || []).map((r: any) => r.name) })}; path=/; max-age=3600; samesite=strict`;
          }

          // Merge anonymous cart with user cart
          try {
            const sessionId = localStorage.getItem('cart-session-id');
            if (sessionId) {
              console.log('🛒 Merging anonymous cart with user cart after verification...');
              await apiClient.post('/cart/merge', { sessionId });
              localStorage.removeItem('cart-session-id');
              console.log('✅ Cart merged successfully');
            }
          } catch (mergeError) {
            console.error('⚠️ Cart merge failed (non-critical):', mergeError);
          }
        }

        // Handle different verification types
        if (type === 'registration') {
          // User is now auto-logged in, redirect to shop
          setTimeout(() => {
            router.push('/?message=Account verified successfully!')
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