import type { EventHandler, FocusEvent, RefObject, SyntheticEvent } from "react"
import type {
  Align,
  BaseContainerProps,
  BaseInputConfig,
  BaseVarients,
  ExtendedVarients,
  FileInputOptions,
  Flow,
  Icons,
  InputOptions,
  Justify,
  Sizes,
  TextSizes,
} from "../../types"

interface InputProps<T extends HTMLInputElement | HTMLTextAreaElement> {
  ref: RefObject<T | null>
  // onChange: (e: ChangeEvent<T, Element>) => void
  config: InputOptions
  flow?: Flow
  onFocus?: (e: FocusEvent<T, Element>) => void
  onBlur?: (e: FocusEvent<T, Element>) => void
  className?: string
}

interface FieldProps {
  config: BaseInputConfig
  flow?: Flow
  justify?: Justify
  align?: Align
  className?: string
}

interface FileInputProps {
  config: FileInputOptions
  flow?: Flow
  className?: string
  onFocus?: (e: FocusEvent<HTMLInputElement, Element>) => void
  onBlur?: (e: FocusEvent<HTMLInputElement, Element>) => void
}

export interface FormButtonConfig {
  text?: string
  loadingText?: string
  icon?: Icons
  onClick?: EventHandler<SyntheticEvent<HTMLFormElement>>
  loadingIcon?: Icons
  varient?: BaseVarients | ExtendedVarients
  size?: Sizes
}

interface FormButtonGroupConfig {
  submit?: false | FormButtonConfig
  reset?: false | FormButtonConfig
}

export interface FormConfig {
  title?: string
  titleSize?: TextSizes
  formID?: string
  buttonConfig?: FormButtonGroupConfig
}

interface FormProps extends BaseContainerProps {
  config: Partial<FormConfig>
  action: (formData: FormData) => Promise<void> | void
  reset: EventHandler<SyntheticEvent<HTMLFormElement>>
  isLoading?: boolean
}

export type { FieldProps, FileInputProps, FormProps, InputProps }
