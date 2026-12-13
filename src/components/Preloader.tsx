import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let cancelled = false
    const progressTimer = window.setInterval(() => {
      setProgress((current) => Math.min(current + 1, 92))
    }, 24)

    const logo = new Image()
    logo.src = '/assets/logo.png'
    Promise.all([document.fonts.ready, logo.decode()])
      .then(() => {
        if (cancelled) return
        window.clearInterval(progressTimer)
        setProgress(100)
        setReady(true)
      })
      .catch((error: unknown) => {
        console.error('Unable to load UYVO preloader assets.', error)
        if (cancelled) return
        window.clearInterval(progressTimer)
        setProgress(100)
        setReady(true)
      })

    return () => {
      cancelled = true
      window.clearInterval(progressTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <motion.div
      className="preloader"
      role="status"
      aria-label="Loading UYVO website"
      initial={{ opacity: 1 }}
      animate={ready ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (ready) onComplete()
      }}
    >
      <span className="preloader-watermark" aria-hidden="true">UYVO</span>
      <div className="preloader-content">
        <motion.img
          className="preloader-logo"
          src="/assets/logo.png"
          alt="UYVO"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="preloader-track" aria-hidden="true">
          <motion.span
            className="preloader-progress"
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: 'easeOut' }}
          />
        </div>
        <span className="preloader-percent" aria-hidden="true">{progress}%</span>
      </div>
    </motion.div>
  )
}
