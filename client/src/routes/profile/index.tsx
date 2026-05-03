import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ProfileImage } from './-components/ProfileImage'
import { UpdateUserModal } from './-components/UpdateUserModal'
import type { ChangeEvent } from 'react'
import type { BaseInputConfig, FileInputOptions } from '@/core/types'
import { TextButton } from '@/core/components/buttons/Button'
import { ButtonGroup } from '@/core/components/buttons/ButtonGroup'
import { Box } from '@/core/components/containers/Box'
import { Spinner } from '@/core/components/loading/Spinner'
import { useModal } from '@/core/components/modals/hooks/useModal'
import { Section } from '@/core/components/surfaces/Section'
import { Text } from '@/core/components/typography/Text'
import useAuthUser from '@/services/auth/useAuthUser'
import useMutateUser from './-hooks/useMutateUser'

export const Route = createFileRoute('/profile/')({
  component: RouteComponent,
})

function RouteComponent() {
  const {} = useMutateUser()
  const { openModal, closeModal, isOpen } = useModal()
  const { user, status: qStatus } = useAuthUser()
  const [filename, setFilename] = useState<string>(
    user?.avatar_config.filename ?? '',
  )
  const fileOpts: FileInputOptions = {
    key: 0,
    label: 'File',
    name: 'file',
    type: 'file',
    file: filename,
    onChange: (event: ChangeEvent<HTMLInputElement, Element>) => {
      if (event.target.files) {
        setFilename(event.target.files[0].name)
      }
    },
  }

  let configs: Array<BaseInputConfig> = []
  if (user) {
    configs = [
      {
        id: 1,
        name: 'username',
        type: 'text',
        defaultValue: user.username,
      },
      {
        id: 2,
        name: 'email',
        type: 'text',
        defaultValue: user.email,
      },
      {
        id: 3,
        name: 'about_me',
        type: 'textarea',
        defaultValue: user.about_me,
        rows: 6,
      },
    ]
  }

  if (qStatus === 'pending') {
    return (
      <Box
        flow='col'
        align='center'
        justify='center'
      >
        <Spinner size='3xl' />
      </Box>
    )
  }

  if (user && qStatus === 'success') {
    return (
      <Section
        size='md'
        header={{
          text: user.username,
          align: 'start',
          size: 'md',
          type: 'title',
        }}
      >
        <Box
          flow='col'
          spacing={8}
          className='pt-20'
        >
          <UpdateUserModal
            action={action}
            fileOpts={fileOpts}
            inputOpts={configs}
            status={status}
            handleCloseModal={closeModal}
            isOpen={isOpen}
          />
          {status === 'pending' ?
            <p>Updating...</p>
          : user.avatar_config.config ?
            <>
              <ProfileImage config={user.avatar_config.config.thumbnail} />
              <Text>{user.email}</Text>
              <Text>{user.about_me}</Text>
            </>
          : null}
          <ButtonGroup>
            <TextButton onClick={openModal}>Edit Profile</TextButton>
          </ButtonGroup>
        </Box>
      </Section>
    )
  }
}
