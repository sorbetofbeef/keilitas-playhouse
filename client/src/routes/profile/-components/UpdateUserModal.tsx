import type { BaseInputConfig, FileInputOptions } from '@/core/types'
import { Field } from '@/core/components/forms/Field'
import { FileInput } from '@/core/components/forms/FileInput'
import { Form } from '@/core/components/forms/Form'
import { PaperModal } from '@/core/components/modals/PaperModal'

interface UpdateUserModalProps {
  isOpen: boolean
  status: 'pending' | 'success' | 'error' | 'idle'
  handleCloseModal: () => void
  fileOpts: FileInputOptions
  inputOpts: Array<BaseInputConfig>
  action: (data: { data: FormData }) => void
}

export const UpdateUserModal = ({
  isOpen,
  status,
  handleCloseModal,
  fileOpts,
  inputOpts,
  action,
}: UpdateUserModalProps) => {
  return (
    <PaperModal
      isOpen={isOpen || status === 'pending'}
      onClickAway={() => {
        if (status === 'pending') {
          return
        }
        handleCloseModal()
      }}
    >
      <Form
        action={(data) => action({ data })}
        reset={(event) => {
          handleCloseModal()
          event.target.dispatchEvent(event.nativeEvent)
        }}
        isLoading={status === 'pending'}
        config={{ title: 'Upload Content' }}
      >
        <FileInput config={fileOpts} />
        {inputOpts.map((config) => (
          <Field
            key={config.id}
            config={config}
          />
        ))}
      </Form>
    </PaperModal>
  )
}
