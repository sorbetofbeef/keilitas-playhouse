import { TextButton } from "../buttons/Button"
import { ButtonGroup } from "../buttons/ButtonGroup"
import { Box } from "../containers/Box"
import { Paper } from "../surfaces/Paper"
import { Modal } from "./Modal"
import type React from "react"
import type { ModalProps } from "./Modal.types"

export interface DialogConfig {
  accept: {
    text: string
    handler: <T>(
      e: React.SyntheticEvent,
      value?: T | Array<T>,
    ) => Promise<void> | void
  }
  cancel: { text: string; handler: <T>(value?: T | Array<T>) => void }
}

interface ConfirmDialogProps extends ModalProps {
  config: DialogConfig
}

export function ConfirmDialogue<T>({
  transition = "slideUp",
  onClickAway,
  children,
  isOpen,
  config,
}: ConfirmDialogProps) {
  function onSubmit(
    e: React.SyntheticEvent<Element, Event>,
    value?: T | Array<T>,
  ) {
    e.preventDefault()
    if (value) {
      config.accept.handler<T>(e, value)
    } else {
      config.accept.handler(e)
    }
    onClickAway(e)
  }

  function onReset(e: React.SyntheticEvent, value?: T | Array<T>) {
    if (value) {
      config.cancel.handler<T>(value)
    } else {
      config.cancel.handler()
    }
    onClickAway(e)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClickAway={onClickAway}
      transition={transition}
    >
      <Paper size='fit'>
        <Box flow='col'>
          {children}
          <ButtonGroup>
            <TextButton
              varient='success'
              onClick={(event: React.SyntheticEvent<Element, Event>) => {
                onSubmit(event)
              }}
            >
              {config.accept.text}
            </TextButton>
            <TextButton
              varient='error'
              onClick={(event: React.SyntheticEvent<Element, Event>) => {
                onReset(event)
              }}
            >
              {config.cancel.text}
            </TextButton>
          </ButtonGroup>
        </Box>
      </Paper>
    </Modal>
  )
}
