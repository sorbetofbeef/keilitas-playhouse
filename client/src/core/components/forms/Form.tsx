import { useId } from 'react'
import { IconButton, TextButton } from '../buttons/Button'
import { ButtonGroup } from '../buttons/ButtonGroup'
import { Heading } from '../typography/Heading'
import { FieldSet } from './FieldSet'
import type { FormConfig, FormProps } from './Form.types'

const formConfig: FormConfig = {
  title: '',
  titleSize: 'lg',
  buttonConfig: {
    submit: {
      text: 'Submit',
      loadingText: 'Submitting...',
      varient: 'outline',
      size: 'md',
    },
    reset: {
      text: 'Cancel',
      varient: 'error',
      size: 'md',
    },
  },
}
const formFlow = {
  col: 'sm:flex-col ',
  row: 'sm:flex-row sm:flex-wrap',
}

const justification = {
  start: 'sm:justify-start',
  center: 'sm:justify-center',
  end: 'sm:justify-end',
  between: 'sm:justify-between',
  evenly: 'sm:justify-evenly',
}

const alignment = {
  stretch: 'sm:items-stretch',
  start: 'sm:items-start',
  center: 'sm:items-center',
  end: 'sm:items-end',
}

export const Form = ({
  children,
  flow = 'col',
  align = 'stretch',
  justify = 'evenly',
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

  return (
    <form
      action={action}
      onReset={reset}
      id={opts.formID}
      // onSubmit={action}
      className={`flex flex-col w-full flex-1 justify-evenly items-center gap-y-4 ${justification[justify]} ${alignment[align]} ${formFlow[flow]}`}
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
