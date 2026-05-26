import type { InputProps } from "./Form.types"

export function TextInput({
  ref,
  className,
  config,
  onFocus,
  onBlur,
}: InputProps<HTMLInputElement>) {
  const baseClassList =
    "bg-primary rounded-md p-2 outline-2 outline-border-primary/70 focus:outline-brand"
  const cx = `${baseClassList} ${className ?? ""}`
  const { id, name, type, defaultValue } = config

  return (
    <input
      defaultValue={defaultValue}
      id={id}
      ref={ref}
      className={cx}
      name={name}
      type={type}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  )
}
