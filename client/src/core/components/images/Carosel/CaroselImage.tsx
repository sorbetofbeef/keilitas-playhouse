import { StaticImage } from "../Image"

const CaroselImage = ({ config }) => {
  return (
    <div className='bg-surface-800/50 border-2 rounded-xl border-surface-900/50'>
      <StaticImage
        size='lg'
        align='center'
        config={config}
      />
    </div>
  )
}

export default CaroselImage
