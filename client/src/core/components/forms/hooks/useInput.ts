import type { FocusEvent } from "react"
import { useId, useLayoutEffect, useRef } from "react"
import type { BaseInputConfig } from "@/core/types"
import { createTitleText } from "@/core/util/strings"

export function useInput<T extends HTMLInputElement | HTMLTextAreaElement>(
  input: BaseInputConfig,
) {
  const isTextArea = input.type === "textarea"
  const labelRef = useRef<HTMLLabelElement | null>(null)
  const inputRef = useRef<T | null>(null)
  const inputID = useId()
  const config = {
    id: inputID,
    key: input.id,
    name: input.name,
    defaultValue: input.defaultValue,
    label: createTitleText(input.name),
    type: input.type === "textarea" ? undefined : input.type,
    rows: input.type === "textarea" ? input.rows : undefined,
    columns: input.type === "textarea" ? input.cols : undefined,
    errorText: input.errorText,
    isTextArea: input.type === "textarea",
  }

  function handleFocus<TFocus extends HTMLTextAreaElement | HTMLInputElement>(
    e: FocusEvent<TFocus, Element>,
  ) {
    if (inputRef.current?.value === "") {
      if (e.type === "focus") {
        inputFocused(true)
      }
      if (e.type === "blur") {
        inputFocused(false)
      }
    }
  }
  useLayoutEffect(() => {
    if (labelRef.current) {
      if (
        inputRef.current?.value !== "" ||
        inputRef.current?.defaultValue !== ""
      ) {
        labelRef.current.classList.add("-translate-x-2")
        labelRef.current.classList.add("-translate-y-7")
        labelRef.current.classList.add("scale-80")
      }
      if (
        inputRef.current?.value === "" ||
        inputRef.current?.defaultValue === ""
      ) {
        labelRef.current.classList.remove("-translate-x-2")
        labelRef.current.classList.remove("-translate-y-7")
        labelRef.current.classList.remove("text-primary")
        labelRef.current.classList.add("text-surface-text/80")
        labelRef.current.classList.remove("scale-80")
      }
    }
  }, [])

  function inputFocused(focus: boolean) {
    if (labelRef.current) {
      if (
        inputRef.current?.value === "" ||
        inputRef.current?.defaultValue === ""
      ) {
        if (focus) {
          labelRef.current.classList.add("-translate-x-2")
          labelRef.current.classList.add("-translate-y-7")
          labelRef.current.classList.remove("text-surface-text/80")
          labelRef.current.classList.add("text-primary")
          labelRef.current.classList.add("scale-80")
        } else {
          labelRef.current.classList.remove("-translate-x-2")
          labelRef.current.classList.remove("-translate-y-7")
          labelRef.current.classList.remove("text-primary")
          labelRef.current.classList.add("text-surface-text/80")
          labelRef.current.classList.remove("scale-80")
        }
      }
      if (
        inputRef.current?.value !== "" &&
        inputRef.current?.defaultValue !== ""
      ) {
        labelRef.current.classList.add("-translate-x-2")
        labelRef.current.classList.add("-translate-y-7")
        labelRef.current.classList.add("scale-80")

        if (focus) {
          labelRef.current.classList.remove("text-surface-text/80")
          labelRef.current.classList.add("text-primary")
        } else {
          labelRef.current.classList.remove("text-primary")
          labelRef.current.classList.add("text-surface-text/80")
        }
      }
    }
  }

  const inputConfig = {
    onFocus: handleFocus,
    onBlur: handleFocus,
    ...config,
  }
  const textAreaConfig = {
    onFocus: handleFocus,
    onBlur: handleFocus,
    ...config,
  }

  return {
    isTextArea,
    inputRef,
    labelRef,
    opts: isTextArea ? inputConfig : textAreaConfig,
  }
}
