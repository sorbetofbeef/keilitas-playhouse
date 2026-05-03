import { Link } from '@tanstack/react-router'
import { StaticImage } from '../../images/Image'
import type { ImageDetail } from '@/models/image'

export const Logo = (props: {
  onClick: () => void
  to: string
  config: ImageDetail
}) => {
  const { config, to, onClick } = props
  return (
    <div className="overflow-hidden rounded-full outline-2 outline-primary/80 shadow-md shadow-surface-900/50">
      <Link
        to={to}
        onClick={() => {
          onClick()
        }}
      >
        <StaticImage align="middle" shape="circle" config={config} />
      </Link>
    </div>
  )
}
