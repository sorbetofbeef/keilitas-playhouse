import type { RefObject } from "react"
import type { FieldProps } from "./Form.types"
import { useInput } from "./hooks/useInput"
import { Label } from "./Label"
import { TextAreaInput } from "./TextAreaInput"
import { TextInput } from "./TextInput"

export const Field = <T extends HTMLInputElement | HTMLTextAreaElement>({
  config,
  flow = "col",
  className,
}: FieldProps) => {
  const fieldFlow = {
    col: "sm:flex-col sm:justify-evenly sm:items-stretch",
    row: "sm:flex-row sm:flex-wrap sm:justify-evenly sm:items-stretch",
  }[flow]

  const { opts, inputRef, labelRef } = useInput<T>(config)

  return (
    <div
      key={opts.key}
      className={`relative w-full flex flex-col flex-1 justify-start items-stretch ${fieldFlow} ${className ?? ""}`}
    >
      {opts.label ? (
        <Label
          id={opts.id}
          ref={labelRef}
        >
          {opts.label}
        </Label>
      ) : null}
      {opts.isTextArea ? (
        <TextAreaInput
          ref={inputRef as RefObject<HTMLTextAreaElement>}
          flow={flow}
          className=''
          // onChange={onChange<HTMLTextAreaElement>}
          onFocus={opts.onFocus<HTMLTextAreaElement>}
          onBlur={opts.onFocus<HTMLTextAreaElement>}
          config={opts}
        />
      ) : (
        <TextInput
          ref={inputRef as RefObject<HTMLInputElement>}
          flow={flow}
          className=''
          // onChange={onChange<HTMLInputElement>}
          onFocus={opts.onFocus<HTMLInputElement>}
          onBlur={opts.onFocus<HTMLInputElement>}
          config={opts}
        />
      )}
      <p className='absolute top-0 left-5 text-error-text'>{opts.errorText}</p>
    </div>
  )
}
