import { useId } from "react"
import { IconButton, TextButton } from "../buttons/Button"
import { ButtonGroup } from "../buttons/ButtonGroup"
import { Heading } from "../typography/Heading"
import { FieldSet } from "./FieldSet"
import type { FormConfig, FormProps } from "./Form.types"
import { setProps } from "@/core/lib/theme/theme"

const formConfig: FormConfig = {
  title: "",
  titleSize: "lg",
  buttonConfig: {
    submit: {
      text: "Submit",
      loadingText: "Submitting...",
      varient: "primary",
      size: "md",
    },
    reset: {
      text: "Cancel",
      varient: "error",
      size: "md",
    },
  },
}
export const Form = ({
  children,
  flow = "col",
  align = "stretch",
  justify = "evenly",
  isLoading = false,
  config = formConfig,
  action,
  reset,
}: Partial<FormProps>) => {
  const { title, formID, titleSize } = config
  let { buttonConfig } = config
  buttonConfig = { ...formConfig.buttonConfig, ...buttonConfig }
  const id = useId()
  const opts: FormConfig = {
    ...formConfig,
    title: title,
    titleSize: titleSize ?? formConfig.titleSize,
    formID: formID ? formID : id,
    buttonConfig: {
      ...buttonConfig,
    },
  }

  const { cx } = setProps({ flow, align, justify })

  return (
    <form
      action={action}
      onReset={reset}
      id={opts.formID}
      // onSubmit={action}
      className={`flex flex-col w-full flex-1 justify-evenly items-center gap-y-4 ${cx}`}
    >
      {opts.title ?
        <Heading
          tag='h2'
          align='center'
          size={opts.titleSize}
        >
          {config.title}
        </Heading>
      : null}
      <FieldSet flow={flow}>{children}</FieldSet>
      {opts.buttonConfig?.submit || opts.buttonConfig?.reset ?
        <ButtonGroup flow='row'>
          {opts.buttonConfig.submit ?
            opts.buttonConfig.submit.text ?
              <TextButton
                formID={config.formID}
                type='submit'
                varient={opts.buttonConfig.submit.varient}
                isDisabled={isLoading}
              >
                {isLoading ?
                  opts.buttonConfig.submit.loadingText
                : opts.buttonConfig.submit.text}
              </TextButton>
            : <IconButton
                formID={config.formID}
                type='submit'
                icon={
                  isLoading ?
                    opts.buttonConfig.submit.loadingIcon
                  : opts.buttonConfig.submit.icon
                }
                varient={opts.buttonConfig.submit.varient}
                isDisabled={isLoading}
              />

          : null}
          {opts.buttonConfig.reset ?
            opts.buttonConfig.reset.text ?
              <TextButton
                type='reset'
                varient={opts.buttonConfig.reset.varient}
                isDisabled={isLoading}
              >
                {opts.buttonConfig.reset.text}
              </TextButton>
            : <IconButton
                formID={config.formID}
                icon={opts.buttonConfig.reset.icon}
                type='reset'
                varient={opts.buttonConfig.reset.varient}
                isDisabled={isLoading}
              />

          : null}
        </ButtonGroup>
      : null}
    </form>
  )
}
