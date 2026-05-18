import { createFileRoute } from "@tanstack/react-router"
import { Suspense, useState } from "react"
import { useQuery, useSuspenseQuery } from "@tanstack/react-query"
import { ProfileImage } from "./-components/ProfileImage"
import { UpdateUserModal } from "./-components/UpdateUserModal"
import type { ChangeEvent } from "react"
import type { BaseInputConfig, FileInputOptions } from "@/core/types"
import { TextButton } from "@/core/components/buttons/Button"
import { ButtonGroup } from "@/core/components/buttons/ButtonGroup"
import { Box } from "@/core/components/containers/Box"
import { Spinner } from "@/core/components/loading/Spinner"
import { useModal } from "@/core/components/modals/hooks/useModal"
import { Section } from "@/core/components/surfaces/Section"
import { Text } from "@/core/components/typography/Text"
import { authQueryOpts } from "@/services/auth/authUserQueries"
import { useMutateUser } from "@/services/user/useUserService"

export const Route = createFileRoute("/profile/")({
  component: RouteComponent,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(authQueryOpts())
  },
})

function RouteComponent() {
  const { openModal, closeModal, isOpen } = useModal()
  const { data: user } = useSuspenseQuery(authQueryOpts())
  const { error, status, updateFn: action } = useMutateUser()
  const [filename, setFilename] = useState<string>(user.avatar_config.filename)
  const fileOpts: FileInputOptions = {
    key: 0,
    label: "File",
    name: "file",
    type: "file",
    file: filename,
    onChange: (event: ChangeEvent<HTMLInputElement, Element>) => {
      if (event.target.files) {
        setFilename(event.target.files[0].name)
      }
    },
  }

  let configs: Array<BaseInputConfig> = []
  configs = [
    {
      id: 1,
      name: "username",
      type: "text",
      defaultValue: user.username,
    },
    {
      id: 2,
      name: "email",
      type: "text",
      defaultValue: user.email,
    },
    {
      id: 3,
      name: "about_me",
      type: "textarea",
      defaultValue: user.about_me,
      rows: 6,
    },
  ]

  return (
    <Section
      size='md'
      header={{
        text: user.username,
        align: "start",
        size: "md",
        type: "title",
      }}
    >
      <Box
        flow='col'
        spacing={8}
        className='pt-20'
      >
        <Suspense
          fallback={
            <Box
              flow='col'
              align='center'
              justify='center'
            >
              <Spinner size='3xl' />
            </Box>
          }
        >
          <UpdateUserModal
            action={action}
            fileOpts={fileOpts}
            inputOpts={configs}
            status={status}
            handleCloseModal={closeModal}
            isOpen={isOpen}
          />
          {status === "pending" ?
            <p>Updating...</p>
          : user.avatar_config.varients ?
            <>
              <ProfileImage config={user.avatar_config.varients.thumbnail} />
              <Text>{user.email}</Text>
              <Text>{user.about_me}</Text>
            </>
          : null}
        </Suspense>
        <ButtonGroup>
          <TextButton onClick={openModal}>Edit Profile</TextButton>
        </ButtonGroup>
      </Box>
    </Section>
  )
}
