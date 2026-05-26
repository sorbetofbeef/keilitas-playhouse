import { useState } from "react"
import type { BaseInputConfig, FileInputOptions } from "@/core/types"
import type { ChangeEvent } from "react"
import { FileInput } from "@/core/components/forms/FileInput"
import { Form } from "@/core/components/forms/Form"
import { PaperModal } from "@/core/components/modals/PaperModal"
import { validateVideo } from "@/lib/zod/validations/media"
import { Field } from "@/core/components/forms/Field"

const fileOpts: FileInputOptions = {
  key: 0,
  label: "File",
  name: "file",
  type: "file",
  file: "",
  onChange: undefined,
}
const configs: Array<BaseInputConfig> = [
  {
    id: 1,
    name: "title",
    type: "text",
  },
  {
    id: 2,
    name: "description",
    type: "textarea",
    rows: 6,
  },
]

export function UploadVideoModal(props: {
  uploadStatus: "pending" | "error" | "success" | "idle"
  uploadFn: ({ data }: { data: FormData }) => void
  isOpen: boolean
  closeModal: () => void
}) {
  const { isOpen, uploadStatus, closeModal, uploadFn } = props
  const [filename, setFilename] = useState<string | null>(null)
  fileOpts.onChange = (event: ChangeEvent<HTMLInputElement, Element>) => {
    if (event.target.files) {
      setFilename(event.target.files[0].name)
    }
  }
  return (
    <PaperModal
      isOpen={isOpen}
      onClickAway={() => {
        if (uploadStatus === "pending") {
          return
        }
        closeModal()
      }}
    >
      <Form
        action={(formData) => {
          const file = formData.get("file") as File
          const check = validateVideo(file, "file")
          if (!check.ok) {
            console.log(check.errors?.toString())
            return
          }
          if (filename) {
            formData.set("filename", filename)
            uploadFn({ data: formData })
          } else {
            console.error("Missing file...")
            return
          }
        }}
        isLoading={uploadStatus === "pending"}
        config={{ title: "Upload Content" }}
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
  )
}
