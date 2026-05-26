import type { InputProps } from "./Form.types"

export function TextAreaInput({
  ref,
  className,
  config,
  onBlur,
  onFocus,
}: InputProps<HTMLTextAreaElement>) {
  const baseClassList =
    "bg-primary rounded-md p-2 outline-2 outline-border-primary/70 focus:outline-brand"
  const cx = `${baseClassList} ${className ?? ""}`

  const { name, rows, columns, id, defaultValue } = config

  return (
    <textarea
      id={id}
      ref={ref}
      className={cx}
      defaultValue={defaultValue}
      name={name}
      rows={rows}
      cols={columns}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  )
}
