import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Chip } from '../components/Chip'
import { ContactCard } from '../components/ContactCard'
import { InfoCard } from '../components/InfoCard'
import { runConfetti } from '../confetti'
import { TOTAL } from '../quiz'

/**
 * Figma: 05 Success (51:609). No way back into the quiz.
 * `celebrate` is false when the player reopens the link after submitting.
 */
export function Done({ celebrate }: { celebrate: boolean }) {
  const reduce = useReducedMotion()
  const pop = celebrate && !reduce

  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!pop || !canvasRef.current) return
    return runConfetti(canvasRef.current)
  }, [pop])

  return (
    <div className="flex min-h-full flex-col justify-between gap-4 px-5 pt-6 pb-[57px]">
      {/* Figma keeps the confetti under the content. */}
      {pop && <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 size-full" />}
      <div className="relative z-1 flex flex-col gap-4">
        <div className="flex flex-col items-start gap-4">
          <p className="text-label text-white">RideWise</p>
          <Chip>
            {TOTAL} / {TOTAL}
          </Chip>
          <motion.h1
            className="origin-left text-display text-lime-500"
            initial={pop ? { scale: 0.8, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.45 }}
          >
            Done.
          </motion.h1>
          <p className="text-subtitle text-white">Answers are in. No edits now.</p>
          <p className="text-body text-gray-300">We’ll announce the results a bit later in our Telegram channel:</p>
        </div>
        <a href="https://t.me/motoMentor" target="_blank" rel="noopener noreferrer" className="block">
          <InfoCard title="@motoMentor" />
        </a>
      </div>
      <ContactCard className="relative z-1" />
    </div>
  )
}
