import { Search, X } from "lucide-react"
import { motion } from "motion/react"
import type { FocusEvent } from "react"
import { useId, useState } from "react"
import type { BaseInputConfig } from "../../../types"
import { Form } from "../../forms/Form"
import type { FormConfig } from "../../forms/Form.types"
import { useInput } from "../../forms/hooks/useInput"
import { TextInput } from "../../forms/TextInput"

const formConfig: FormConfig = {
  formID: "",
  title: undefined,
  titleSize: undefined,
  buttonConfig: {
    submit: false,
    reset: false,
  },
}

export const SearchBar = (props: { config: BaseInputConfig }) => {
  const { config } = props
  const { opts, inputRef } = useInput<HTMLInputElement>(config)
  const [focused, setFocused] = useState(!!inputRef.current?.value)

  // const navContext = useNavContext()
  // const { handleSearch } = navContext!

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    if (inputRef.current?.value === "") {
      if (e.type === "focus") {
        setFocused(true)
      }
      if (e.type === "blur") {
        setFocused(false)
      }
    }
  }

  const formID = useId()
  formConfig.formID = formID

  return (
    <div
      key={opts.key}
      className={`relative min-h-0 max-h-5 flex flex-col justify-start items-stretch`}
    >
      <motion.label
        animate={{ left: focused ? -25 : 0 }}
        className='absolute'
        htmlFor={opts.id}
      >
        <Search
          size={20}
          className={`${focused ? "stroke-primary" : "stroke-surface-text/70"}`}
        />
      </motion.label>
      <Form
        config={formConfig}
        flow='row'
      >
        <TextInput
          flow='col'
          ref={inputRef}
          className='min-h-0 max-h-5'
          onFocus={handleFocus}
          onBlur={handleFocus}
          config={opts}
        />
      </Form>
      <motion.div
        animate={{ right: focused ? 1 : -10, opacity: focused ? 1 : 0 }}
        className='absolute'
      >
        <X
          size={20}
          className='stroke-error'
        />
      </motion.div>
    </div>
  )
}
