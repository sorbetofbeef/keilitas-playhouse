import type { ImageDetail } from "@/models/image"

export const ProfileImage = (props: { config?: ImageDetail }) => {
  const { config } = props
  const imageURL = `https://storage.googleapis.com/keilitas_playhouse/${config?.path}`

  return (
    <div className='rounded-full size-max mx-auto border-2 border-primary'>
      <img
        src={imageURL}
        alt={config?.alt}
        width={config?.res ? config.res[0] : 0}
        height={config?.res ? config.res[1] : 0}
        className='rounded-full object-cover object-center my-auto mx-auth'
      />
    </div>
  )
}
