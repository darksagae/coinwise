import { useEffect, useRef } from 'react'

type VideoBackgroundProps = {
  onVideoReady: () => void
}

const VIDEO_SRC =
  '/1782066233149-motion_105.mp4'

function VideoBackground({ onVideoReady }: VideoBackgroundProps) {
  const readyRef = useRef(false)

  const signalReady = () => {
    if (readyRef.current) return
    readyRef.current = true
    onVideoReady()
  }

  useEffect(() => {
    // Ensure UI never stays blank if media events are delayed
    const id = window.setTimeout(signalReady, 800)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <video
        className="h-full w-full object-cover opacity-90"
        src={VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={signalReady}
        onCanPlay={signalReady}
        onError={signalReady}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-brand-bg to-transparent" />
    </div>
  )
}

export default VideoBackground
