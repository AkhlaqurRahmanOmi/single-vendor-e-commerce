"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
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
import { registerSchema, type RegisterFormData } from "@/lib/validations/auth"

interface RegisterFormProps {
  onSubmit: (data: RegisterFormData) => Promise<void>
  isLoading?: boolean
}

export function RegisterForm({ onSubmit, isLoading = false }: RegisterFormProps) {
  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur", // Real-time validation on blur
  })

  const handleSubmit = async (data: RegisterFormData) => {
    try {
      await onSubmit(data)
    } catch (error) {
      // Error handling is managed by the parent component
      console.error("Registration form submission error:", error)
    }
  }

  // Generate unique IDs for form fields to ensure proper label associations
  const firstNameId = React.useId()
  const lastNameId = React.useId()
  const emailId = React.useId()
  const passwordId = React.useId()
  const confirmPasswordId = React.useId()

  return (
    <Form {...form}>
      <form 
        onSubmit={form.handleSubmit(handleSubmit)} 
        className="space-y-5 sm:space-y-4"
        noValidate // We handle validation with Zod
        aria-label="Create account form"
      >
        {/* First Name and Last Name Row - Stack on mobile, side-by-side on tablet+ */}
        <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3">
          <legend className="sr-only">Personal information</legend>
          
          <FormField
            control={form.control}
            name="firstName"
            render={({ field, fieldState }) => (
              <FormItem className="space-y-2">
                <FormLabel 
                  htmlFor={firstNameId}
                  className="text-sm font-medium"
                >
                  First Name
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    id={firstNameId}
                    type="text"
                    placeholder="Enter your first name"
                    disabled={isLoading}
                    className="h-12 sm:h-11 text-base sm:text-sm" // Touch-friendly height on mobile
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.error ? `${firstNameId}-error` : undefined}
                    autoComplete="given-name"
                    autoCapitalize="words"
                  />
                </FormControl>
                <FormMessage 
                  id={`${firstNameId}-error`}
                  className="text-xs sm:text-sm"
                  role="alert"
                  aria-live="polite"
                />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lastName"
            render={({ field, fieldState }) => (
              <FormItem className="space-y-2">
                <FormLabel 
                  htmlFor={lastNameId}
                  className="text-sm font-medium"
                >
                  Last Name
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    id={lastNameId}
                    type="text"
                    placeholder="Enter your last name"
                    disabled={isLoading}
                    className="h-12 sm:h-11 text-base sm:text-sm" // Touch-friendly height on mobile
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.error ? `${lastNameId}-error` : undefined}
                    autoComplete="family-name"
                    autoCapitalize="words"
                  />
                </FormControl>
                <FormMessage 
                  id={`${lastNameId}-error`}
                  className="text-xs sm:text-sm"
                  role="alert"
                  aria-live="polite"
                />
              </FormItem>
            )}
          />
        </fieldset>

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

        {/* Password Fields */}
        <fieldset className="space-y-4">
          <legend className="sr-only">Password information</legend>
          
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
                    placeholder="Create a password"
                    disabled={isLoading}
                    className="h-12 sm:h-11 text-base sm:text-sm" // Touch-friendly height on mobile
                    aria-invalid={fieldState.invalid}
                    aria-describedby={`${passwordId}-requirements ${fieldState.error ? `${passwordId}-error` : ''}`}
                    autoComplete="new-password"
                  />
                </FormControl>
                <div 
                  id={`${passwordId}-requirements`}
                  className="text-xs text-muted-foreground"
                >
                  Must be at least 8 characters with uppercase, lowercase, and number
                </div>
                <FormMessage 
                  id={`${passwordId}-error`}
                  className="text-xs sm:text-sm"
                  role="alert"
                  aria-live="polite"
                />
              </FormItem>
            )}
          />

          {/* Confirm Password Field */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field, fieldState }) => (
              <FormItem className="space-y-2">
                <FormLabel 
                  htmlFor={confirmPasswordId}
                  className="text-sm font-medium"
                >
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    id={confirmPasswordId}
                    type="password"
                    placeholder="Confirm your password"
                    disabled={isLoading}
                    className="h-12 sm:h-11 text-base sm:text-sm" // Touch-friendly height on mobile
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.error ? `${confirmPasswordId}-error` : undefined}
                    autoComplete="new-password"
                  />
                </FormControl>
                <FormMessage 
                  id={`${confirmPasswordId}-error`}
                  className="text-xs sm:text-sm"
                  role="alert"
                  aria-live="polite"
                />
              </FormItem>
            )}
          />
        </fieldset>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="auth"
          size="auth"
          className="w-full h-12 sm:h-11 text-base sm:text-sm font-medium mt-6" // Touch-friendly button
          disabled={isLoading}
          aria-describedby={isLoading ? "register-loading" : undefined}
        >
          {isLoading ? "Creating account..." : "Create account"}
          {isLoading && (
            <span id="register-loading" className="sr-only">
              Please wait while we create your account
            </span>
          )}
        </Button>
      </form>
    </Form>
  )
}