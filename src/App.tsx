import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react'
import type { SegmentState } from './components/ProgressSegment'
import { DESKTOP_QUERY, useAppViewport } from './hooks/useAppViewport'
import { useMediaQuery } from './hooks/useMediaQuery'
import { hintSrc, TOTAL } from './quiz'
import { Counting } from './screens/Counting'
import { Desktop } from './screens/Desktop'
import { Done } from './screens/Done'
import { Intro } from './screens/Intro'
import { Name } from './screens/Name'
import { Question } from './screens/Question'

const Styleguide = lazy(() => import('./pages/Styleguide'))

type Screen = 'intro' | 'name' | 'question' | 'counting' | 'done'

/** How long the Counting screen stays before Done (the full animation lands in phase 3). */
const COUNTING_MS = 2500

function Quiz() {
  const [screen, setScreen] = useState<Screen>('intro')
  const [name, setName] = useState('')
  const [index, setIndex] = useState(0)
  /** null = not reached yet, '' = skipped, text = answered. */
  const [answers, setAnswers] = useState<(string | null)[]>(() => Array(TOTAL).fill(null))
  const [drafts, setDrafts] = useState<string[]>(() => Array(TOTAL).fill(''))
  const keeperRef = useRef<HTMLInputElement>(null)

  useAppViewport()

  const segments = useMemo<SegmentState[]>(
    () =>
      answers.map((a, i) =>
        i === index ? 'current' : a === null ? 'upcoming' : a === '' ? 'skipped' : 'done',
      ),
    [answers, index],
  )

  const start = () => {
    // iOS opens the keyboard only from a tap: focus a stand-in input now and
    // hand the focus over to the Name input when it mounts.
    keeperRef.current?.focus()
    new Image().src = hintSrc(0)
    setScreen('name')
  }

  const submit = useCallback(() => {
    const value = drafts[index].trim()
    setAnswers((prev) => prev.map((a, i) => (i === index ? value : a)))
    if (index < TOTAL - 1) {
      setIndex(index + 1)
    } else {
      ;(document.activeElement as HTMLElement | null)?.blur()
      setScreen('counting')
      window.setTimeout(() => setScreen('done'), COUNTING_MS)
    }
  }, [drafts, index])

  return (
    <div
      className="fixed inset-x-0 overflow-y-auto bg-gray-900 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
      style={{ top: 'var(--app-top, 0px)', height: 'var(--app-height, 100dvh)' }}
    >
      <input
        ref={keeperRef}
        aria-hidden
        tabIndex={-1}
        className="pointer-events-none fixed top-0 left-0 size-px text-body opacity-0"
      />
      {screen === 'intro' && <Intro onStart={start} />}
      {screen === 'name' && (
        <Name
          initialName={name}
          onBack={() => {
            ;(document.activeElement as HTMLElement | null)?.blur()
            setScreen('intro')
          }}
          onNext={(n) => {
            setName(n)
            setScreen('question')
          }}
        />
      )}
      {screen === 'question' && (
        <Question
          index={index}
          draft={drafts[index]}
          segments={segments}
          onDraftChange={(v) => setDrafts((prev) => prev.map((d, i) => (i === index ? v : d)))}
          onSubmit={submit}
          onBack={() => setIndex((i) => Math.max(0, i - 1))}
        />
      )}
      {screen === 'counting' && <Counting />}
      {screen === 'done' && <Done />}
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
