import { FieldError, FieldErrors } from "react-hook-form"
import { ZodError, ZodIssue } from "zod"

/**
 * Form error handling and formatting utilities
 */

export interface FormError {
  field?: string
  message: string
  type: 'validation' | 'server' | 'network'
}

/**
 * Formats a single field error for display
 */
export function formatFieldError(error: FieldError | undefined): string {
  if (!error) return ""
  return error.message || "This field is required"
}

/**
 * Formats multiple field errors into a readable format
 */
export function formatFieldErrors(errors: FieldErrors): Record<string, string> {
  const formattedErrors: Record<string, string> = {}
  
  Object.keys(errors).forEach((field) => {
    const error = errors[field] as FieldError | undefined
    if (error) {
      formattedErrors[field] = formatFieldError(error)
    }
  })
  
  return formattedErrors
}

/**
 * Converts Zod validation errors to form-friendly format
 */
export function formatZodErrors(error: ZodError): Record<string, string> {
  const formattedErrors: Record<string, string> = {}
  
  error.issues.forEach((err: ZodIssue) => {
    const field = err.path.join('.')
    formattedErrors[field] = err.message
  })
  
  return formattedErrors
}

/**
 * Creates a standardized error message for different error types
 */
export function createFormError(
  message: string, 
  type: FormError['type'] = 'validation',
  field?: string
): FormError {
  return {
    field,
    message,
    type
  }
}

/**
 * Form state management helpers
 */

export interface FormState<T = any> {
  data: T
  errors: Record<string, string>
  isLoading: boolean
  isSubmitting: boolean
  isDirty: boolean
  isValid: boolean
}

/**
 * Creates initial form state
 */
export function createInitialFormState<T>(initialData: T): FormState<T> {
  return {
    data: initialData,
    errors: {},
    isLoading: false,
    isSubmitting: false,
    isDirty: false,
    isValid: false
  }
}

/**
 * Updates form state with new data
 */
export function updateFormState<T>(
  currentState: FormState<T>,
  updates: Partial<FormState<T>>
): FormState<T> {
  return {
    ...currentState,
    ...updates
  }
}

/**
 * Clears all form errors
 */
export function clearFormErrors<T>(state: FormState<T>): FormState<T> {
  return {
    ...state,
    errors: {}
  }
}

/**
 * Sets form errors
 */
export function setFormErrors<T>(
  state: FormState<T>, 
  errors: Record<string, string>
): FormState<T> {
  return {
    ...state,
    errors,
    isValid: Object.keys(errors).length === 0
  }
}

/**
 * Sets form loading state
 */
export function setFormLoading<T>(
  state: FormState<T>, 
  isLoading: boolean
): FormState<T> {
  return {
    ...state,
    isLoading,
    isSubmitting: isLoading
  }
}

/**
 * Validates if form has any errors
 */
export function hasFormErrors(errors: Record<string, string>): boolean {
  return Object.keys(errors).length > 0
}

/**
 * Gets the first error message from form errors
 */
export function getFirstFormError(errors: Record<string, string>): string | null {
  const errorKeys = Object.keys(errors)
  if (errorKeys.length === 0) return null
  return errors[errorKeys[0]]
}

/**
 * Debounce utility for form validation
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

/**
 * Common form field validation states
 */
export const VALIDATION_STATES = {
  IDLE: 'idle',
  VALIDATING: 'validating',
  VALID: 'valid',
  INVALID: 'invalid'
} as const

export type ValidationState = typeof VALIDATION_STATES[keyof typeof VALIDATION_STATES]

/**
 * Helper to determine field validation state
 */
export function getFieldValidationState(
  fieldName: string,
  errors: Record<string, string>,
  isDirty: boolean
): ValidationState {
  if (!isDirty) return VALIDATION_STATES.IDLE
  if (errors[fieldName]) return VALIDATION_STATES.INVALID
  return VALIDATION_STATES.VALID
}