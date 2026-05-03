import { createFileRoute, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import UserImage from './-components/UserImage'
import type { ChangeEvent } from 'react'
import type { BaseInputConfig, FileInputOptions } from '@/core/types'
import { TextIconButton } from '@/core/components/buttons/Button'
import { ButtonGroup } from '@/core/components/buttons/ButtonGroup'
import { Box } from '@/core/components/containers/Box'
import { Field } from '@/core/components/forms/Field'
import { FileInput } from '@/core/components/forms/FileInput'
import { Form } from '@/core/components/forms/Form'
import { Spinner } from '@/core/components/loading/Spinner'
import { useModal } from '@/core/components/modals/hooks/useModal'
import { PaperModal } from '@/core/components/modals/PaperModal'
import { validateImage } from '@/lib/zod/validations/media'
import { useFetchImagesQuery } from '@/services/images/useImageQueries'
import useMutateImage from '@/services/images/useMutateImage'
import { Text } from '@/core/components/typography/Text'

const fileOpts: FileInputOptions = {
  key: 0,
  label: 'File',
  name: 'file',
  type: 'file',
  file: '',
  onChange: undefined,
}
const configs: Array<BaseInputConfig> = [
  {
    id: 1,
    name: 'title',
    type: 'text',
  },
  {
    id: 2,
    name: 'description',
    type: 'textarea',
    rows: 6,
  },
]

export const Route = createFileRoute('/content/images')({
  component: RouteComponent,
})

function RouteComponent() {
  const { isOpen, openModal, closeModal } = useModal()
  const [filename, setFilename] = useState<string | null>(null)
  fileOpts.onChange = (event: ChangeEvent<HTMLInputElement, Element>) => {
    if (event.target.files) {
      setFilename(event.target.files[0].name)
    }
  }

  const {
    images,
    status: queryStatus,
    error: queryError,
  } = useFetchImagesQuery()

  const {
    error: mutateError,
    uploadImage,
    deleteImage,
    updateImage,
  } = useMutateImage(user_id)
  const { uploadFn, status: uploadStatus, vars } = uploadImage
  const { updateFn, status: updateStatus } = updateImage
  const { deleteFn, status: deleteStatus } = deleteImage

  const size = 'md'

  if (queryError && queryStatus === 'error') {
    return (
      <div>
        Error {queryError.status}: {mutateError?.message}
      </div>
    )
  }

  if (mutateError && uploadStatus === 'error') {
    return (
      <div>
        <Text align='center'>
          Upload Error {mutateError.status}: {mutateError.message}
        </Text>
      </div>
    )
  }

  return (
    <>
      <PaperModal
        isOpen={isOpen || uploadStatus === 'pending'}
        onClickAway={() => {
          if (uploadStatus === 'pending') {
            return
          }
          closeModal()
        }}
      >
        <Form
          action={(formData) => {
            const file = formData.get('file') as File
            const check = validateImage(file, 'file')
            if (!check.ok) {
              console.log(check.errors?.toString())
              return
            }
            if (filename) {
              formData.set('filename', filename)
              uploadFn(formData)
            } else {
              console.error('Missing file...')
              return
            }
          }}
          isLoading={uploadStatus === 'pending'}
          config={{ title: 'Upload Content' }}
        >
          <FileInput config={fileOpts} />
          {configs.map((config) => (
            <Field
              key={config.id}
              config={config}
            />
          ))}
        </Form>
      </PaperModal>
      <Box flow='col'>
        <Box flow='row'>
          {queryStatus === 'success' ?
            images?.map((image) =>
              image.config.config?.[size] ?
                <UserImage
                  key={image.id}
                  image={image}
                  error={mutateError}
                  status={{ update: updateStatus, delete: deleteStatus }}
                  handleUpdate={updateFn}
                  handleDelete={deleteFn}
                  config={image.config.config[size]}
                />
              : null,
            )
          : null}
          {vars && uploadStatus === 'success' ?
            <Spinner />
          : null}
        </Box>
        <ButtonGroup flow='row'>
          <TextIconButton
            icon='upload'
            varient='primary'
            onClick={() => openModal()}
          >
            Add Content
          </TextIconButton>
        </ButtonGroup>
      </Box>
    </>
  )
}
