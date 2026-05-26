export const Jumbotron = (props: { title: string }) => {
  const imageURL =
    "https://storage.googleapis.com/keilitas_playhouse/public/app/images/jumbotron_image.jpg"

  return (
    <div className={`relative -top-15 sm:-top-60 xl:-top-40 flex flex-col`}>
      <h1
        className={`sticky z-30 top-20 text-shadow-lg text-shadow-primary text-fg-alt text-5xl sm:text-6xl md:text-9xl text-center`}
      >
        <strong>{props.title}</strong>
      </h1>
      <img
        alt='Sexy mama'
        className='relative top-0 mask-linear-180 mask-linear-from-0% mask-linear-to-90% w-screen object-cover min-h-fit'
        src={imageURL}
      />
    </div>
  )
}
