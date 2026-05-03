import { Ban, Check, Info } from "lucide-react"
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react"
import { useEffect, useRef } from "react"
import { useNotify } from "../../contexts/NotifyContext"

export const Notify = ({ level, msg }) => {
  const { clearNotification, exists } = useNotify()

  const transitionStartRef = useRef(undefined)

  useEffect(() => {
    const frame = requestAnimationFrame((timestamp) =>
      clearNotification(timestamp, 5000, transitionStartRef)
    )

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [clearNotification])

  let notifyLevel = {
    error: "border-punch-red-500 shadow-punch-red-950/80 bg-punch-red-100",
    success: "border-honeydew-500 shadow-honeydew-950/80 bg-honeydew-100",
    info: "border-cerulean-500 shadow-cerulean-950/80 bg-cerulean-100",
  }[exists ? level : null]

  let progressBar = {
    error: ["bg-punch-red-300", "bg-punch-red-500"],
    success: ["bg-honeydew-300", "bg-honeydew-500"],
    info: ["bg-cerulean-300", "bg-cerulean-500"],
  }[exists ? level : null]

  let icon = {
    error: () => (
      <Ban
        size={32}
        className='stroke-punch-red-500'
      />
    ),
    success: () => (
      <Check
        size={32}
        className='stroke-honeydew-500'
      />
    ),
    info: () => (
      <Info
        size={32}
        className='stroke-cerulean-500'
      />
    ),
  }[exists ? level : null]

  return (
    <motion.div
      initial={{ x: 400 }}
      animate={{ x: 0 }}
      exit={{ x: 400 }}
      // ref={notificationRef}
      // className={`transition-transform translate-x-400 relative z-100 right-0 w-fit gap-x-5 border-2 rounded-2xl shadow-md flex flex-col ${notifyLevel}`}
      className={`relative z-100 right-0 w-fit gap-x-5 border-2 rounded-2xl shadow-md flex flex-col ${notifyLevel}`}
    >
      <div className='flex flex-row gap-y-2 justify-evenly items-center px-4 pt-2'>
        <div className='flex'>{exists ? icon() : null}</div>
        <div className='flex text-oxford-navy-950 p-2 text-xl font-semibold'>
          {exists ? msg : null}
        </div>
      </div>
      <div
        className={`w-full h-2 flex flex-col justify-center rounded-b-2xl ${progressBar[0]}`}
      >
        {/* <div */}
        {/*   // ref={progressBarRef} */}
        {/*   className={`${progressBar[1]}  h-2 rounded-b-2xl`} */}
        {/* /> */}
      </div>
    </motion.div>
  )
}
