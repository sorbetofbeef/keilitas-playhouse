import { createFileRoute } from "@tanstack/react-router"

const fileOpts: FileInputOptions = {
  key: 0,
  label: "File",
  name: "file",
  type: "file",
  file: "",
  onChange: undefined,
}
const configs: BaseInputConfig[] = [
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

export const Route = createFileRoute("/content/videos")({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/content/videos"!</div>
}
