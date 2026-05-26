import { useEffect, useRef } from "react"
import Hls from "hls.js"

export const Player = ({ src }: { src: string }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    let hls: Hls
    if (videoRef.current) {
      const video = videoRef.current

      // 1. Check if hls.js is supported (MSE-based browsers)
      if (Hls.isSupported()) {
        hls = new Hls()
        hls.loadSource(src)
        hls.attachMedia(video)
      }
      // 2. Native support (e.g., Safari) for direct playback
      else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = src
      }
    }

    return () => {
      if (hls) {
        hls.destroy()
      }
    }
  }, [src])

  return (
    <div className='w-md'>
      <video
        ref={videoRef}
        controls
        className='w-md'
      />
    </div>
  )
}
