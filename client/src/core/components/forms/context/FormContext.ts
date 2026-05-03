import { createContext, use } from 'react'
import type { RefObject } from 'react'

interface FormContext {
  addInput: <T extends HTMLTextAreaElement | HTMLInputElement>(
    ref: RefObject<T>,
  ) => void
  getInputs: () => Record<
    string,
    RefObject<HTMLTextAreaElement | HTMLInputElement | null>
  >
}

export const FormContext = createContext<FormContext | null>(null)

export const useFormContext = () => {
  const context = use(FormContext)
  if (context === null) {
    throw new Error('useFormContext must be used inside FormProvider')
  }
  return context
}
