import { Link } from "@tanstack/react-router"
import { StaticImage } from "../../images/Image"
import type { VariantDetail } from "@/models/processor"

export const Logo = (props: {
  onClick: () => void
  to: string
  config: VariantDetail
}) => {
  const { config, to, onClick } = props
  return (
    <div className='overflow-hidden rounded-full outline-2 outline-brand/80 shadow-md shadow-primary-shadow/50'>
      <Link
        to={to}
        onClick={() => {
          onClick()
        }}
      >
        <StaticImage
          align='middle'
          shape='circle'
          config={config}
        />
      </Link>
    </div>
  )
}
