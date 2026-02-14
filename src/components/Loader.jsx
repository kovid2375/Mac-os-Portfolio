import React, { useEffect, useState } from 'react'

const Loader = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = 2400
    const intervalMs = 40
    const step = 100 / (duration / intervalMs)

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step
        return next >= 100 ? 100 : next
      })
    }, intervalMs)

    return () => clearInterval(timer)
  }, [])

  const progressValue = Math.round(progress)

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-b from-[#0b0b0d] to-[#050507] text-white">
      <div className="w-full max-w-sm px-8">
        <p className="mb-1 text-xs uppercase tracking-[0.3em] text-white/45">Loading</p>
        <h2 className="mb-5 bg-gradient-to-r from-white via-zinc-300 to-white bg-clip-text text-2xl font-semibold tracking-[0.04em] text-transparent animate-pulse">
          Enjoy the Experience
        </h2>

        <div className="mb-4 flex items-end gap-3">
          <span className="font-mono text-7xl leading-none text-white/95">
            {String(progressValue).padStart(3, '0')}
          </span>
          <span className="pb-2 font-mono text-lg text-white/50">%</span>
        </div>

        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full bg-gradient-to-r from-zinc-200 to-white transition-all duration-100"
            style={{ width: `${progressValue}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default Loader
