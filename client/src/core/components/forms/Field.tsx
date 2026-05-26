import { useInput } from "./hooks/useInput"
import { Label } from "./Label"
import { TextAreaInput } from "./TextAreaInput"
import { TextInput } from "./TextInput"
import type { FieldProps } from "./Form.types"
import type { RefObject } from "react"
import { setProps } from "@/core/lib/theme/theme"

export const Field = <T extends HTMLInputElement | HTMLTextAreaElement>({
  config,
  flow = "col",
  justify = "evenly",
  align = "stretch",
  className,
}: FieldProps) => {
  const { cx } = setProps({ justify, flow, align, className })

  const { opts, inputRef, labelRef } = useInput<T>(config)

  return (
    <div
      key={opts.key}
      className={`relative w-full flex flex-col flex-1 justify-start items-stretch ${cx}`}
    >
      {opts.label ?
        <Label
          id={opts.id}
          ref={labelRef}
        >
          {opts.label}
        </Label>
      : null}
      {opts.isTextArea ?
        <TextAreaInput
          ref={inputRef as RefObject<HTMLTextAreaElement>}
          flow={flow}
          className=''
          // onChange={onChange<HTMLTextAreaElement>}
          onFocus={opts.onFocus<HTMLTextAreaElement>}
          onBlur={opts.onFocus<HTMLTextAreaElement>}
          config={opts}
        />
      : <TextInput
          ref={inputRef as RefObject<HTMLInputElement>}
          flow={flow}
          className=''
          // onChange={onChange<HTMLInputElement>}
          onFocus={opts.onFocus<HTMLInputElement>}
          onBlur={opts.onFocus<HTMLInputElement>}
          config={opts}
        />
      }
      <p className='absolute top-0 left-5 text-error'>{opts.errorText}</p>
    </div>
  )
}
