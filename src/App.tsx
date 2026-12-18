import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { submitAnswers } from './api'
import type { SegmentState } from './components/ProgressSegment'
import { DESKTOP_QUERY, useAppViewport } from './hooks/useAppViewport'
import { useMediaQuery } from './hooks/useMediaQuery'
import { hintFiles } from './hints'
import { COUNTING_GIF, TOTAL } from './quiz'
import { Counting, type SendStatus } from './screens/Counting'
import { Desktop } from './screens/Desktop'
import { Done } from './screens/Done'
import { Intro } from './screens/Intro'
import { Name } from './screens/Name'
import { Question } from './screens/Question'
import { loadProgress, saveProgress, type Progress, type Screen } from './storage'

const Styleguide = lazy(() => import('./pages/Styleguide'))

function blurActive() {
  ;(document.activeElement as HTMLElement | null)?.blur()
}

/** Each screen cross-fades in and out (0.3 s, Motion spec "5 → Done"). */
function ScreenLayer({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="absolute inset-0 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function Quiz() {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [sendStatus, setSendStatus] = useState<SendStatus>('sending')
  /** Confetti only right after a submit, not when the link is reopened. */
  const [celebrate, setCelebrate] = useState(false)
  const keeperRef = useRef<HTMLInputElement>(null)
  const { screen, name, index, answers, drafts } = progress

  useAppViewport()

  // Progress is saved after every step; a reload resumes where the player left off.
  useEffect(() => saveProgress(progress), [progress])

  const update = useCallback((patch: Partial<Progress>) => setProgress((p) => ({ ...p, ...patch })), [])
  const go = useCallback((s: Screen) => update({ screen: s }), [update])

  const segments = useMemo<SegmentState[]>(
    () =>
      answers.map((a, i) =>
        i === index ? 'current' : a === null ? 'upcoming' : a === '' ? 'skipped' : 'done',
      ),
    [answers, index],
  )

  /** Sends the answers once; the status drives the Counting screen. */
  const send = useCallback(async (p: Progress) => {
    try {
      await submitAnswers({
        clientId: p.clientId,
        name: p.name,
        answers: p.answers.map((a) => a ?? ''),
      })
      setProgress((prev) => ({ ...prev, submitted: true }))
      setSendStatus('sent')
    } catch {
      setSendStatus('error')
    }
  }, [])

  // Reopened mid-submit (reload on the Counting screen): send again.
  const [initial] = useState(progress)
  useEffect(() => {
    if (initial.screen === 'counting' && !initial.submitted) send(initial)
  }, [initial, send])

  const start = () => {
    // iOS opens the keyboard only from a tap: focus a stand-in input now and
    // hand the focus over to the Name input when it mounts.
    keeperRef.current?.focus()
    for (const f of hintFiles(0)) new Image().src = f
    go('name')
  }

  const submitQuestion = () => {
    const value = drafts[index].trim()
    const nextAnswers = answers.map((a, i) => (i === index ? value : a))
    if (index < TOTAL - 1) {
      update({ answers: nextAnswers, index: index + 1 })
    } else {
      blurActive()
      const next = { ...progress, answers: nextAnswers, screen: 'counting' as const }
      setProgress(next)
      setSendStatus('sending')
      send(next)
    }
  }

  return (
    <div
      className="fixed inset-x-0 overflow-hidden bg-gray-900 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
      style={{ top: 'var(--app-top, 0px)', height: 'var(--app-height, 100dvh)' }}
    >
      <input
        ref={keeperRef}
        aria-hidden
        tabIndex={-1}
        className="pointer-events-none fixed top-0 left-0 size-px text-body opacity-0"
      />
      <div className="relative size-full">
        <AnimatePresence initial={false}>
          {screen === 'intro' && (
            <ScreenLayer key="intro">
              <Intro onStart={start} />
            </ScreenLayer>
          )}
          {screen === 'name' && (
            <ScreenLayer key="name">
              <Name
                initialName={name}
                onBack={() => {
                  blurActive()
                  go('intro')
                }}
                onNext={(n) => update({ name: n, screen: 'question' })}
              />
            </ScreenLayer>
          )}
          {screen === 'question' && (
            <ScreenLayer key="question">
              <Question
                index={index}
                draft={drafts[index]}
                segments={segments}
                onDraftChange={(v) =>
                  setProgress((p) => ({ ...p, drafts: p.drafts.map((d, i) => (i === p.index ? v : d)) }))
                }
                onSubmit={submitQuestion}
                onBack={() => update({ index: Math.max(0, index - 1) })}
              />
            </ScreenLayer>
          )}
          {screen === 'counting' && (
            <ScreenLayer key="counting">
              <Counting
                gifSrc={COUNTING_GIF}
                status={sendStatus}
                onRetry={() => {
                  setSendStatus('sending')
                  send(progress)
                }}
                onExited={() => {
                  setCelebrate(true)
                  go('done')
                }}
              />
            </ScreenLayer>
          )}
          {screen === 'done' && (
            <ScreenLayer key="done">
              <Done celebrate={celebrate} />
            </ScreenLayer>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function App() {
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const path = window.location.pathname.replace(/\/+$/, '')

  if (path === '/styleguide') {
    return (
      <Suspense fallback={null}>
        <Styleguide />
      </Suspense>
    )
  }
  return isDesktop ? <Desktop /> : <Quiz />
}

export default App
