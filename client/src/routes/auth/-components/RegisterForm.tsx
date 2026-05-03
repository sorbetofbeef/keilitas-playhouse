import type { UseMutateFunction } from '@tanstack/react-query'
import type { FormConfig } from '@/core/components/forms/Form.types'
import type { BaseInputConfig } from '@/core/types'
import { Field } from '@/core/components/forms/Field'
import { Form } from '@/core/components/forms/Form'

const formConfig: Partial<FormConfig> = {
  title: 'Register',
  titleSize: 'lg',
  buttonConfig: {
    reset: {
      text: 'Cancel',
      varient: 'secondary',
      size: 'md',
    },
    submit: {
      text: 'Register',
      loadingText: 'Registering...',
      varient: 'primary',
      size: 'md',
    },
  },
}

const inputs: Array<BaseInputConfig> = [
  {
    id: 0,
    name: 'username',
    type: 'text',
  },
  {
    id: 1,
    name: 'email',
    type: 'email',
  },
  {
    id: 2,
    name: 'password',
    type: 'password',
  },
  {
    id: 3,
    name: 'confirm_password',
    type: 'password',
  },
]

export default function RegisterForm({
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
