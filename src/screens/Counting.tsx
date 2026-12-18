import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { GifCard } from '../components/GifCard'
import { Sticker } from '../components/Sticker'
import { Toast } from '../components/Toast'
import { useFitScale } from '../hooks/useFitScale'

export type SendStatus = 'sending' | 'error' | 'sent'

/** Minimum time the GIF holds on screen (Motion spec, step 4). */
const HOLD_MS = 2500

/*
 * Keyframes from Figma (04b · 1 → 5), as offsets from the settled spot.
 * Figma counts rotation counter-clockwise, CSS clockwise: Figma +8° = CSS −8°.
 */
const KF_START = { x: -14, y: 588, rotate: -8 } // 1 — below the screen
const KF_RISE = { x: -14, y: 21, rotate: -6 } // 2 — rises to the upper half
const KF_SETTLED = { x: 0, y: 0, rotate: 4 } // 3/4 — settled
const KF_GONE = { x: -14, y: 0, rotate: 24, scale: 0.12, opacity: 0 } // 5 — shrinks away

const gentle = (duration: number) => ({ type: 'spring' as const, duration, bounce: 0.25 })

/**
 * Figma: 04b Counting (68:467 → 71:482) and the "Motion spec" frame.
 * Holds at least 2.5 s and until the answers are in; if sending fails, shows
 * the error toast and a Retry button instead of moving on.
 */
export function Counting({
  gifSrc,
  status,
  onRetry,
  onExited,
}: {
  gifSrc?: string
  status: SendStatus
  onRetry: () => void
  onExited: () => void
}) {
  const reduce = useReducedMotion()
  const [scope, animate] = useAnimate()
  const fitRef = useRef<HTMLDivElement>(null)
  const fit = useFitScale(fitRef, 330)
  const cardRef = useRef<HTMLDivElement>(null)
  const stickerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [held, setHeld] = useState(false)
  const [hadError, setHadError] = useState(false)
  const exiting = useRef(false)

  // A failed send is shown only once the hold is over ("show the error toast instead").
  const showError = held && status === 'error'
  if (showError && !hadError) setHadError(true)

  // Intro: rise → sway & settle (+ sticker) → text fades in → hold.
  useEffect(() => {
    let timer = 0
    const run = async () => {
      if (reduce) {
        await Promise.all([
          animate(stickerRef.current!, { opacity: 1, scale: 1 }, { duration: 0.3 }),
          animate(textRef.current!, { opacity: 1 }, { duration: 0.3 }),
        ])
      } else {
        await animate(cardRef.current!, KF_RISE, { ...gentle(0.7), delay: 0.2 })
        animate(stickerRef.current!, { opacity: 1, scale: 1 }, gentle(0.6))
        await animate(cardRef.current!, KF_SETTLED, gentle(0.6))
        await animate(textRef.current!, { opacity: 1 }, { duration: 0.45, ease: 'easeOut' })
      }
      timer = window.setTimeout(() => setHeld(true), HOLD_MS)
    }
    run()
    return () => window.clearTimeout(timer)
  }, [animate, reduce])

  // Exit once the hold is over and the answers are in.
  useEffect(() => {
    if (!held || status !== 'sent' || exiting.current) return
    exiting.current = true
    Promise.all([
      animate(cardRef.current!, KF_GONE, { duration: 0.4, ease: 'easeIn' }),
      animate(stickerRef.current!, { opacity: 0 }, { duration: 0.25 }),
      animate(textRef.current!, { opacity: 0 }, { duration: 0.4 }),
    ]).then(onExited)
  }, [held, status, animate, onExited])

  return (
    <div ref={scope} className="relative flex min-h-full flex-col items-center justify-center gap-7 px-5 pb-[60px]">
      <AnimatePresence>
        {showError && (
          <motion.div
            key="toast"
            className="fixed inset-x-5 top-[calc(12px+env(safe-area-inset-top))] z-10"
            initial={{ y: -120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -120, opacity: 0 }}
            transition={reduce ? { duration: 0.2 } : gentle(0.5)}
          >
            <Toast type="error">Couldn’t send your answers. Check the connection and try again.</Toast>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Figma size 330 × 340; shrinks on the narrowest phones. */}
      <div ref={fitRef} className="flex w-full shrink-0 justify-center" style={{ height: 340 * fit }}>
        <div className="relative h-[340px] w-[330px] shrink-0 origin-top" style={{ transform: `scale(${fit})` }}>
          {/* Start values are set on first render, so nothing flashes at the settled spot. */}
          <motion.div ref={cardRef} className="absolute top-5 left-[29px]" initial={reduce ? KF_SETTLED : KF_START}>
            <GifCard src={gifSrc} />
          </motion.div>
          <motion.div
            ref={stickerRef}
            className="absolute top-[11px] left-[218px]"
            initial={{ opacity: 0, scale: 0.6 }}
          >
            <Sticker className="rotate-10">hold on</Sticker>
          </motion.div>
        </div>
      </div>

      <motion.div ref={textRef} className="flex flex-col items-center gap-2 text-center" initial={{ opacity: 0 }}>
        <p className="text-heading text-lime-500">Counting</p>
        <p className="text-body text-gray-300">
          Sending your answers
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
            >
              .
            </motion.span>
          ))}
        </p>
        {hadError && status !== 'sent' && (
          <Button className="mt-5 w-[200px]" loading={status === 'sending'} onClick={onRetry}>
            {status === 'sending' ? 'Sending…' : 'Retry'}
          </Button>
        )}
      </motion.div>
    </div>
  )
}
