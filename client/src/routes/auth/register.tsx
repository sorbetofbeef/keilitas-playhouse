import { createFileRoute } from '@tanstack/react-router'
import { AuthForm } from './-components/AuthForm'
import type { FormConfig } from '@/core/components/forms/Form.types'
import type { BaseInputConfig } from '@/core/types'
import { Text } from '@/core/components/typography/Text'
import useAuthService from '@/services/auth/useAuthService'

export const Route = createFileRoute('/auth/register')({
  component: RegisterRouteComponent,
})

const formConfig: FormConfig = {
  title: 'Account Creation',
  titleSize: 'lg',
  buttonConfig: {
    submit: {
      text: 'Register',
      loadingText: 'Registering...',
      varient: 'success',
      size: 'md',
    },
    reset: {
      text: 'Cancel',
      varient: 'error',
      size: 'md',
    },
  },
}

const inputConfig: Array<BaseInputConfig> = [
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

function RegisterRouteComponent() {
  const { register } = useAuthService()
  const { registerFn: action, status, err } = register

  return (
    <>
      <AuthForm
        action={(data) => action({ data })}
        status={status}
        formConfig={formConfig}
        inputConfig={inputConfig}
      />
      {status === 'error' ?
        <Text>{err?.message}</Text>
      : null}
    </>
  )
}
