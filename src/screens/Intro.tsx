import { motion, useAnimate, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { Button } from '../components/Button'
import { cx } from '../components/cx'
import { ExampleCard } from '../components/ExampleCard'
import { InfoCard } from '../components/InfoCard'
import { Sticker } from '../components/Sticker'

/**
 * The example cards fly in from the sides and settle at their Figma tilt,
 * then float gently, out of step with each other. Tapping one straightens it.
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
  const floatRef = useRef<HTMLDivElement>(null)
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
    const settled = delay + 0.9
    // Gentle float of each card on its own.
    if (floatRef.current)
      animate(
        floatRef.current,
        { y: [0, -7, 0], rotate: [0, -1.5 * from, 0] },
        { duration: 3.4, ease: 'easeInOut', repeat: Infinity, delay: settled + (side === 'answer' ? 1.2 : 0) },
      )
    // Parallax drift on top of it: the picture card is "closer" and travels
    // farther; the answer card moves less and the other way round.
    if (driftRef.current) {
      const near = side === 'picture'
      const amp = near ? 16 : 10
      animate(
        driftRef.current,
        { y: near ? [0, -amp, 0, amp, 0] : [0, amp, 0, -amp, 0], x: near ? [0, 3, 0, -3, 0] : [0, -2, 0, 2, 0] },
        { duration: 6, ease: 'easeInOut', repeat: Infinity, delay: settled },
      )
    }
  }, [reduce, animate, scope, from, tilt, delay, side])

  if (reduce) return <ExampleCard side={side} className={cx(className, tilt < 0 ? '-rotate-8' : 'rotate-8')} />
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
        <div ref={floatRef}>
          <ExampleCard side={side} />
        </div>
      </div>
    </motion.div>
  )
}

/** The "16 brands" sticker pops in after the cards. */
function PopSticker() {
  const reduce = useReducedMotion()
  const [scope, animate] = useAnimate<HTMLDivElement>()
  useEffect(() => {
    if (reduce) return
    animate(
      scope.current,
      { scale: [0, 1], rotate: [-20, 8] },
      { type: 'spring', duration: 0.6, bounce: 0.5, delay: 0.75 },
    )
  }, [reduce, animate, scope])
  return (
    <motion.div ref={scope} className="absolute top-[-7px] left-[221px]" style={{ rotate: 8, scale: reduce ? 1 : 0 }}>
      <Sticker>16 brands</Sticker>
    </motion.div>
  )
}

/** Figma: 01 Intro (58:311). */
export function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-full flex-col justify-between gap-6 px-5 pt-6 pb-7">
      <div className="flex flex-col gap-4">
        <p className="text-label text-white">RideWise</p>
        <div className="relative">
          <h1 className="text-display text-lime-500">Moto IQ</h1>
          <PopSticker />
        </div>
        <div className="flex flex-col gap-[54px]">
          <div className="text-body text-gray-300">
            <p>We’ll show you 16 pictures. Each one hints at a motorcycle brand.</p>
            <p className="mt-[1.4em]">Guess it and type the name.</p>
          </div>
          {/* The example pair: picture tilted left, answer tilted right, overlapping. */}
          <div aria-hidden className="relative mx-auto h-[238px] w-[350px] shrink-0">
            <FloatingCard side="picture" tilt={-8} delay={0.1} className="absolute top-[21px] left-[36px]" />
            <FloatingCard side="answer" tilt={8} delay={0.25} className="absolute top-[14px] left-[179px]" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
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
