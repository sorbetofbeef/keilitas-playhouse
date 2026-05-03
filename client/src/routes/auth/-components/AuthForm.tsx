import type { MutationStatus } from '@tanstack/react-query'
import type { FormConfig } from '@/core/components/forms/Form.types'
import type { BaseInputConfig } from '@/core/types'
import { Box } from '@/core/components/containers/Box'
import { Field } from '@/core/components/forms/Field'
import { Form } from '@/core/components/forms/Form'
import { Paper } from '@/core/components/surfaces/Paper'

export function AuthForm(props: {
  action: (formData: FormData) => void | Promise<void>
  formConfig: FormConfig
  inputConfig: Array<BaseInputConfig>
  status: MutationStatus
}) {
  const { action, formConfig, inputConfig, status } = props

  return (
    <Paper
      size='xs'
      varient='outline'
    >
      <Box flow='col'>
        <Form
          flow='row'
          config={formConfig}
          action={action}
          isLoading={status === 'pending'}
        >
          {inputConfig.map((config) => (
            <Field
              key={config.id}
              config={config}
            />
          ))}
        </Form>
      </Box>
    </Paper>
  )
}
