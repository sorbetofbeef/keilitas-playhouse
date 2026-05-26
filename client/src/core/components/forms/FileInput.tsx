import { motion } from "motion/react"
import { useId, useRef, useState } from "react"
import type { ChangeEventHandler } from "react"
import type { FileInputProps } from "./Form.types"
import { setProps } from "@/core/lib/theme/theme"

export const FileInput = ({
  config,
  flow = "col",
  className,
}: FileInputProps) => {
  const { onChange } = config
  const [filename, setFilename] = useState(config.file ?? "")
  const handleFilenameChange: ChangeEventHandler<HTMLInputElement> = (
    event,
  ) => {
    if (event.target.files && event.target.files.length > 0) {
      setFilename(event.target.files[0].name)
      if (onChange) {
        onChange(event)
      }
    }
  }

  const fileID = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.click()
    }
  }

  const baseClassList =
    "bg-surface rounded-md p-2 outline-2 outline-border-primary/70 focus:outline-brand"

  const { cx } = setProps({ flow, className })

  return (
    <div
      key={config.key}
      className={`relative flex flex-col justify-start items-stretch ${cx}`}
    >
      {config.label ?
        <motion.div
          layout
          onClick={handleClick}
          className={`pointer-events-auto absolute ${filename ? "scale-80 -translate-x-2 -translate-y-6" : ""} bg-primary hover:cursor-text rounded-xl top-1.5 left-1 text-fg/80 transition-transform`}
        >
          {config.label}
        </motion.div>
      : null}
      <label
        htmlFor={fileID}
        className={`h-10 w-full ${baseClassList} ${className ?? ""}`}
      >
        {filename}
      </label>
      <input
        type='file'
        ref={inputRef}
        name='file'
        id={fileID}
        className='w-[0.1px] h-[0.1px] opacity-0 overflow-hidden absolute -z-10'
        onChange={handleFilenameChange}
      />
    </div>
  )
}
