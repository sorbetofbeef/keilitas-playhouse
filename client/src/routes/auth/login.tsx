import { createFileRoute } from '@tanstack/react-router'
import { AuthForm } from './-components/AuthForm'
import type { FormConfig } from '@/core/components/forms/Form.types'
import type { BaseInputConfig } from '@/core/types'
import { Text } from '@/core/components/typography/Text'
import useAuthService from '@/services/auth/useAuthService'

export const Route = createFileRoute('/auth/login')({
  component: LoginRouteComponent,
})

const formConfig: FormConfig = {
  title: 'Login',
  titleSize: 'lg',
  buttonConfig: {
    submit: {
      text: 'Login',
      loadingText: 'Logging In...',
      varient: 'primary',
      size: 'md',
    },
    reset: {
      text: 'Cancel',
      varient: 'secondary',
      size: 'md',
    },
  },
}

const inputConfig: Array<BaseInputConfig> = [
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
]

function LoginRouteComponent() {
  const { login } = useAuthService()
  const { loginFn: action, status, err } = login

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
