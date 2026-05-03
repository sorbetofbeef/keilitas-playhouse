import type { UseMutateFunction } from '@tanstack/react-query'
import type { FormConfig } from '@/core/components/forms/Form.types'
import type { BaseInputConfig } from '@/core/types'
import { Field } from '@/core/components/forms/Field'
import { Form } from '@/core/components/forms/Form'

const formConfig: Partial<FormConfig> = {
  title: 'Login',
  titleSize: 'lg',
  buttonConfig: {
    reset: {
      text: 'Cancel',
      varient: 'secondary',
      size: 'md',
    },
    submit: {
      text: 'Login',
      loadingText: 'Logging On...',
      varient: 'primary',
      size: 'md',
    },
  },
}

const inputs: Array<BaseInputConfig> = [
  {
    id: 0,
    name: 'email',
    type: 'email',
  },
  {
    id: 1,
    name: 'password',
    type: 'password',
  },
]

export default function LoginForm({
  action,
}: {
  action: UseMutateFunction<void, Error, FormData, unknown>
}) {
  return (
    <Form
      action={action}
      config={formConfig}
    >
      {inputs.map((config) => (
        <Field
          key={config.id}
          config={config}
        />
      ))}
    </Form>
  )
}
