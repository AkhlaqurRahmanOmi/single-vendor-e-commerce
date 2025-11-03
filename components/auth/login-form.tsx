"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { loginSchema, type LoginFormData } from "@/lib/validations/auth"

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => Promise<void>
  isLoading?: boolean
}

export function LoginForm({ onSubmit, isLoading = false }: LoginFormProps) {
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onBlur", // Real-time validation on blur
  })

  const handleSubmit = async (data: LoginFormData) => {
    try {
      await onSubmit(data)
    } catch (error) {
      // Error handling is managed by the parent component
      console.error("Login form submission error:", error)
    }
  }

  // Generate unique IDs for form fields to ensure proper label associations
  const emailId = React.useId()
  const passwordId = React.useId()
  const rememberMeId = React.useId()

  return (
    <Form {...form}>
      <form 
        onSubmit={form.handleSubmit(handleSubmit)} 
        className="space-y-5 sm:space-y-4"
        noValidate // We handle validation with Zod
        aria-label="Sign in form"
      >
        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <FormItem className="space-y-2">
              <FormLabel 
                htmlFor={emailId}
                className="text-sm font-medium"
              >
                Email address
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  id={emailId}
                  type="email"
                  placeholder="Enter your email address"
                  disabled={isLoading}
                  className="h-12 sm:h-11 text-base sm:text-sm" // Touch-friendly height on mobile
                  aria-invalid={fieldState.invalid}
                  aria-describedby={fieldState.error ? `${emailId}-error` : undefined}
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                />
              </FormControl>
              <FormMessage 
                id={`${emailId}-error`}
                className="text-xs sm:text-sm"
                role="alert"
                aria-live="polite"
              />
            </FormItem>
          )}
        />

        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <FormItem className="space-y-2">
              <FormLabel 
                htmlFor={passwordId}
                className="text-sm font-medium"
              >
                Password
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  id={passwordId}
                  type="password"
                  placeholder="Enter your password"
                  disabled={isLoading}
                  className="h-12 sm:h-11 text-base sm:text-sm" // Touch-friendly height on mobile
                  aria-invalid={fieldState.invalid}
                  aria-describedby={fieldState.error ? `${passwordId}-error` : undefined}
                  autoComplete="current-password"
                />
              </FormControl>
              <FormMessage 
                id={`${passwordId}-error`}
                className="text-xs sm:text-sm"
                role="alert"
                aria-live="polite"
              />
            </FormItem>
          )}
        />

        {/* Remember Me Field */}
        <FormField
          control={form.control}
          name="rememberMe"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-2">
              <FormControl>
                <Checkbox
                  id={rememberMeId}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={isLoading}
                  className="mt-0.5" // Align with text baseline
                  aria-describedby={`${rememberMeId}-description`}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel 
                  htmlFor={rememberMeId}
                  className="text-sm font-normal cursor-pointer"
                >
                  Remember me
                </FormLabel>
                <p 
                  id={`${rememberMeId}-description`}
                  className="text-xs text-muted-foreground sr-only"
                >
                  Keep me signed in on this device
                </p>
              </div>
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="auth"
          size="auth"
          className="w-full h-12 sm:h-11 text-base sm:text-sm font-medium mt-6" // Touch-friendly button
          disabled={isLoading}
          aria-describedby={isLoading ? "login-loading" : undefined}
        >
          {isLoading ? "Signing in..." : "Sign in"}
          {isLoading && (
            <span id="login-loading" className="sr-only">
              Please wait while we sign you in
            </span>
          )}
        </Button>
      </form>
    </Form>
  )
}