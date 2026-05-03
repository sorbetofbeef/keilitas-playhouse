import { useRef } from 'react'
import { FormContext } from './FormContext'
import type { ReactNode, RefObject } from 'react'

export const FormProvider = (props: { children: ReactNode }) => {
  const m = new Map<
    string,
    RefObject<HTMLInputElement | HTMLTextAreaElement | null>
  >()
  const inputs = useRef(m)

  function addInput<T extends HTMLTextAreaElement | HTMLInputElement>(
    ref: RefObject<T>,
  ) {
    inputs.current.set(ref.current.name, ref)
  }

  function getInputs() {
    const values = Object.fromEntries(inputs.current)
    return { ...values }
  }

  const value = {
    addInput,
    getInputs,
  }

  return <FormContext value={value}>{props.children}</FormContext>
}
