import { motion } from 'motion/react'
import { useId, useRef, useState } from 'react'
import type { ChangeEventHandler } from 'react'
import type { FileInputProps } from './Form.types'

export const FileInput = ({
  config,
  flow = 'col',
  className,
}: FileInputProps) => {
  const { onChange } = config
  const [filename, setFilename] = useState(config.file ?? '')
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

  const fieldFlow = {
    col: 'sm:flex-col sm:justify-center sm:items-center',
    row: 'sm:flex-row sm:flex-wrap sm:justify-start sm:items-center',
  }[flow]

  const baseClassList =
    'bg-surface rounded-md p-2 outline-2 outline-surface-text/70 focus:outline-primary'
  return (
    <div
      key={config.key}
      className={`relative flex flex-col justify-start items-stretch ${fieldFlow} ${className ?? ''}`}
    >
      {config.label ? (
        <motion.div
          layout
          onClick={handleClick}
          className={`pointer-events-auto absolute ${filename ? 'scale-80 -translate-x-2 -translate-y-6' : ''} bg-surface hover:cursor-text rounded-xl top-1.5 left-1 text-surface-text/80 transition-transform`}
        >
          {config.label}
        </motion.div>
      ) : null}
      <label
        htmlFor={fileID}
        className={`h-10 w-full ${baseClassList} ${className ?? ''}`}
      >
        {filename}
      </label>
      <input
        type="file"
        ref={inputRef}
        name="file"
        id={fileID}
        className="w-[0.1px] h-[0.1px] opacity-0 overflow-hidden absolute -z-10"
        onChange={handleFilenameChange}
      />
    </div>
  )
}
