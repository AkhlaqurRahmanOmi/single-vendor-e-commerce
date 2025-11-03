"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

// OTP validation schema
const otpSchema = z.object({
  otp: z.string()
    .min(6, "OTP must be 6 digits")
    .max(6, "OTP must be 6 digits")
    .regex(/^\d{6}$/, "OTP must contain only numbers"),
})

export type OtpFormData = z.infer<typeof otpSchema>

interface OtpFormProps {
  onSubmit: (data: OtpFormData) => Promise<void>
  onResend: () => Promise<void>
  isLoading?: boolean
  isResending?: boolean
  email?: string
}

export function OtpForm({ 
  onSubmit, 
  onResend, 
  isLoading = false, 
  isResending = false,
  email 
}: OtpFormProps) {
  const form = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
    mode: "onChange", // Real-time validation
  })

  const handleSubmit = async (data: OtpFormData) => {
    try {
      await onSubmit(data)
    } catch (error) {
      // Error handling is managed by the parent component
      console.error("OTP form submission error:", error)
    }
  }

  const handleResend = async () => {
    try {
      await onResend()
    } catch (error) {
      console.error("OTP resend error:", error)
    }
  }

  // Generate unique ID for form field
  const otpId = React.useId()

  return (
    <div className="space-y-6">
      {email && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            We've sent a verification code to
          </p>
          <p className="text-sm font-medium">{email}</p>
        </div>
      )}

      <Form {...form}>
        <form 
          onSubmit={form.handleSubmit(handleSubmit)} 
          className="space-y-5"
          noValidate
          aria-label="OTP verification form"
        >
          <FormField
            control={form.control}
            name="otp"
            render={({ field, fieldState }) => (
              <FormItem className="space-y-2">
                <FormLabel 
                  htmlFor={otpId}
                  className="text-sm font-medium text-center block"
                >
                  Verification Code
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    id={otpId}
                    type="text"
                    placeholder="Enter 6-digit code"
                    disabled={isLoading}
                    className="h-12 text-center text-lg font-mono tracking-widest"
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.error ? `${otpId}-error` : undefined}
                    autoComplete="one-time-code"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={6}
                    onChange={(e) => {
                      // Only allow numbers
                      const value = e.target.value.replace(/\D/g, '').slice(0, 6)
                      field.onChange(value)
                    }}
                  />
                </FormControl>
                <FormMessage 
                  id={`${otpId}-error`}
                  className="text-xs text-center"
                  role="alert"
                  aria-live="polite"
                />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            variant="auth"
            size="auth"
            className="w-full h-12 text-base font-medium"
            disabled={isLoading || !form.formState.isValid}
            aria-describedby={isLoading ? "otp-loading" : undefined}
          >
            {isLoading ? "Verifying..." : "Verify Code"}
            {isLoading && (
              <span id="otp-loading" className="sr-only">
                Please wait while we verify your code
              </span>
            )}
          </Button>
        </form>
      </Form>

      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-2">
          Didn't receive the code?
        </p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleResend}
          disabled={isResending || isLoading}
          className="text-sm font-medium"
        >
          {isResending ? "Sending..." : "Resend Code"}
        </Button>
      </div>
    </div>
  )
}