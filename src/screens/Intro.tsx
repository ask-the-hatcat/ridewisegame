import { motion, useAnimate, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Button } from '../components/Button'
import { cx } from '../components/cx'
import { ExampleCard } from '../components/ExampleCard'
import { InfoCard } from '../components/InfoCard'
import { Sticker } from '../components/Sticker'
import { useFitScale } from '../hooks/useFitScale'

/** Card sway: seconds from top to bottom, px each way, degrees each way. */
const SWAY = 4
const SWAY_Y = 7
const SWAY_TURN = 0.8

/**
 * The example cards fly in from the sides and settle at their Figma tilt,
 * then sway very slowly up and down, one against the other. Tapping one straightens it.
 * The entrance is started by hand: the screen container skips initial
 * animations on the first screen of the app.
 */
function FloatingCard({
  side,
  className,
  tilt,
  delay,
}: {
  side: 'picture' | 'answer'
  className: string
  tilt: number
  delay: number
}) {
  const reduce = useReducedMotion()
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const driftRef = useRef<HTMLDivElement>(null)
  const from = side === 'picture' ? -1 : 1

  useEffect(() => {
    if (reduce) return
    animate(
      scope.current,
      {
        x: [70 * from, 0],
        y: [50, 0],
        rotate: [tilt + 14 * from, tilt],
        opacity: [0, 1],
      },
      { type: 'spring', duration: 0.8, bounce: 0.35, delay },
    )
    // Then a slow endless sway: one card up while the other goes down.
    // It eases out of the rest position into the loop, so it never jerks.
    const el = driftRef.current
    if (!el) return
    const up = side === 'picture' ? -1 : 1
    const peak = { y: SWAY_Y * up, rotate: SWAY_TURN * up }
    const low = { y: -SWAY_Y * up, rotate: -SWAY_TURN * up }
    animate(el, peak, { duration: SWAY / 2, ease: 'easeOut', delay: delay + 0.9 }).then(() =>
      animate(
        el,
        { y: [peak.y, low.y], rotate: [peak.rotate, low.rotate] },
        { duration: SWAY, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' },
      ),
    )
  }, [reduce, animate, scope, from, tilt, delay, side])

  if (reduce)
    return <ExampleCard side={side} className={cx(className, tilt < 0 ? '-rotate-8' : 'rotate-8')} />
  return (
    <motion.div
      ref={scope}
      className={className}
      style={{ rotate: tilt, opacity: 0 }}
      whileTap={{
        rotate: 0,
        scale: 1.04,
        transition: { type: 'spring', duration: 0.35, bounce: 0.4 },
      }}
    >
      <div ref={driftRef}>
        <ExampleCard side={side} />
      </div>
    </motion.div>
  )
}

/** The "16 brands" sticker pops in after the cards, then gently pulses. */
function PopSticker() {
  const reduce = useReducedMotion()
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const pulseRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (reduce) return
    animate(
      scope.current,
      { scale: [0, 1], rotate: [-20, 8] },
      { type: 'spring', duration: 0.6, bounce: 0.5, delay: 0.75 },
    )
    // Then a soft, slow pulse.
    if (pulseRef.current)
      animate(
        pulseRef.current,
        { scale: [1, 1.07] },
        { duration: 1.4, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror', delay: 1.8 },
      )
  }, [reduce, animate, scope])
  return (
    <motion.div
      ref={scope}
      className="absolute top-[-7px] left-[min(221px,calc(100%-108px))]"
      style={{ rotate: 8, scale: reduce ? 1 : 0 }}
    >
      <div ref={pulseRef}>
        <Sticker>16 brands</Sticker>
      </div>
    </motion.div>
  )
}

/** The example pair's stage in Figma: 54 px gap under the text, then 350 × 238, plus room to sway. */
const STAGE_W = 350
const STAGE_H = 54 + 238 + 14

/** Figma: 01 Intro (58:311). On short phones the example cards shrink so Start stays on screen. */
export function Intro({ onStart }: { onStart: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const scale = useFitScale(stageRef, STAGE_W, STAGE_H)
  return (
    <div className="flex min-h-full flex-col gap-6 px-5 pt-6 pb-7">
      <div className="flex shrink-0 flex-col gap-4">
        <p className="text-label text-white">RideWise</p>
        <div className="relative">
          <h1 className="text-display text-lime-500">Moto IQ</h1>
          <PopSticker />
        </div>
        <div className="text-body text-gray-300">
          <p>We’ll show you 16 pictures. Each one hints at a motorcycle brand.</p>
          <p className="mt-[1.4em]">Guess it and type the name.</p>
        </div>
      </div>
      {/* The example pair: picture tilted left, answer tilted right, overlapping. */}
      <div ref={stageRef} aria-hidden className="relative -mt-6 min-h-[170px] flex-1">
        <div
          className="absolute top-0 left-1/2 h-[292px] w-[350px] origin-top"
          style={{ transform: `translateX(-50%) scale(${scale})` }}
        >
          <FloatingCard side="picture" tilt={-8} delay={0.1} className="absolute top-[75px] left-[36px]" />
          <FloatingCard side="answer" tilt={8} delay={0.25} className="absolute top-[68px] left-[179px]" />
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-2.5">
        <InfoCard title="No cheating." small>
          We can’t check. But it’s way more fun to play it out with each other than with AI.
        </InfoCard>
        <Button className="w-full" onClick={onStart}>
          Start
        </Button>
      </div>
    </div>
  )
}
