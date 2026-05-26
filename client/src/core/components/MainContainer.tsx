import useMediaQuery from "../hooks/useMediaQuery"
import { ToastContainer } from "./notifications/Toast/ToastContainer"
import { useToast } from "./notifications/Toast/ToastContext"
import { PortalWrapper } from "./modals/PortalWrapper"
import type { ReactNode } from "react"

const MainContainer = ({
  children,
  id,
}: {
  children: ReactNode
  id: string
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const { toasts, removeToast } = useToast()
  return (
    <>
      <PortalWrapper id='toasts'>
        <ToastContainer
          toasts={toasts}
          removeToasts={removeToast}
        />
      </PortalWrapper>
      <main
        id={id}
        style={{
          minHeight: !isMobile ? "96vh" : "94vh",
          top: !isMobile ? "2.0rem" : "3.0rem",
        }}
        className={`relative mx-auto py-20 bg-linear-210 from-from-primary to-to-primary`}
      >
        {children}
      </main>
    </>
  )
}

export default MainContainer
