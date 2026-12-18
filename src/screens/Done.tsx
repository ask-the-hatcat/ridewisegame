import confetti from 'canvas-confetti'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { Chip } from '../components/Chip'
import { ContactCard } from '../components/ContactCard'
import { InfoCard } from '../components/InfoCard'
import { CONFETTI_COLORS, TOTAL } from '../quiz'

/** Two bursts from the bottom corners, aimed up and inward, ~2.5 s (Motion spec). */
function burst() {
  const base: confetti.Options = {
    particleCount: 120,
    spread: 55,
    startVelocity: 62,
    gravity: 1.15,
    ticks: 150,
    scalar: 0.9,
    shapes: ['square', 'circle'],
    colors: CONFETTI_COLORS,
    disableForReducedMotion: true,
  }
  confetti({ ...base, angle: 60, origin: { x: 0, y: 1 } })
  confetti({ ...base, angle: 120, origin: { x: 1, y: 1 } })
}

/**
 * Figma: 05 Success (51:609). No way back into the quiz.
 * `celebrate` is false when the player reopens the link after submitting.
 */
export function Done({ celebrate }: { celebrate: boolean }) {
  const reduce = useReducedMotion()
  const pop = celebrate && !reduce

  useEffect(() => {
    if (!pop) return
    burst()
    return () => {
      confetti.reset()
    }
  }, [pop])

  return (
    <div className="flex min-h-full flex-col justify-between gap-4 px-5 pt-6 pb-[57px]">
      <div className="flex flex-col gap-4">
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
          <p className="text-body text-gray-300">
            We’ll announce the results a bit later in our Telegram channel:
          </p>
        </div>
        <a href="https://t.me/motoMentor" target="_blank" rel="noopener noreferrer" className="block">
          <InfoCard title="@motoMentor" />
        </a>
      </div>
      <ContactCard />
    </div>
  )
}
