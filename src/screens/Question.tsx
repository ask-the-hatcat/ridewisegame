import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Photo } from '../components/Photo'
import { Progress } from '../components/Progress'
import type { SegmentState } from '../components/ProgressSegment'
import { TopBar } from '../components/TopBar'
import { HintArt } from '../components/HintArt'
import { HINTS, hintFiles } from '../hints'
import { ANSWER_MAX, COUNTING_GIF, hintNumber, TOTAL } from '../quiz'

type LoadState = 'loading' | 'default' | 'error'

/**
 * Figma: 02 Question — empty (51:303), 03 — typed (51:405), 04 — last (51:507).
 * One instance serves all 16 questions, so the input is never remounted and the
 * keyboard stays open between them.
 */
export function Question({
  index,
  draft,
  segments,
  onDraftChange,
  onSubmit,
  onBack,
}: {
  index: number
  draft: string
  segments: SegmentState[]
  onDraftChange: (value: string) => void
  onSubmit: () => void
  onBack: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const hasText = draft.trim().length > 0
  const isLast = index === TOTAL - 1

  // Image loading state, per question; "Reload" adds a retry counter to the URL.
  const [retry, setRetry] = useState({ index, n: 0 })
  const attempt = retry.index === index ? retry.n : 0
  const query = attempt ? `?r=${attempt}` : ''
  const key = `${index}${query}`
  const files = hintFiles(index)
  const [load, setLoad] = useState<{ key: string; state: LoadState }>({ key, state: 'loading' })
  const loadState: LoadState = files.length === 0 ? 'default' : load.key === key ? load.state : 'loading'

  // Load every file of the hint first, then show it whole.
  useEffect(() => {
    let live = true
    const urls = hintFiles(index).map((f) => f + query)
    if (urls.length === 0) return
    Promise.all(urls.map(loadImage)).then(
      () => live && setLoad({ key, state: 'default' }),
      () => live && setLoad({ key, state: 'error' }),
    )
    return () => {
      live = false
    }
  }, [index, query, key])

  useLayoutEffect(() => {
    inputRef.current?.focus()
  }, [index])

  // Preload the next hint while the player types (and the GIF before the end).
  useEffect(() => {
    for (const f of hintFiles(index + 1)) new Image().src = f
    if (index >= TOTAL - 4 && COUNTING_GIF) new Image().src = COUNTING_GIF
  }, [index])

  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={index > 0 ? onBack : undefined} counter={{ current: index + 1, total: TOTAL }} />
      <Progress states={segments} />
      <div className="flex min-h-0 flex-1 flex-col px-5 py-3">
        <Photo
          state={loadState}
          chip={HINTS[index]?.hint}
          onReload={() => setRetry({ index, n: attempt + 1 })}
          className="min-h-0 flex-1"
        >
          {HINTS[index] && <HintArt art={HINTS[index]} query={query} label={`Hint ${hintNumber(index)}`} />}
        </Photo>
      </div>
      <form
        className="flex shrink-0 gap-2 px-5 pb-3"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
      >
        <Input
          ref={inputRef}
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          placeholder="Brand"
          aria-label={`Answer for hint ${hintNumber(index)}`}
          maxLength={ANSWER_MAX}
          autoComplete="off"
          autoCapitalize="words"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint={isLast ? 'done' : 'next'}
          className="min-w-0 flex-1"
        />
        {/* pointerdown is cancelled so the input keeps focus and the keyboard stays open */}
        <Button
          type="submit"
          variant={hasText ? 'primary' : 'secondary'}
          onPointerDown={(e) => e.preventDefault()}
        >
          {!hasText ? 'Skip' : isLast ? 'Finish' : 'Submit'}
        </Button>
      </form>
    </div>
  )
}

function loadImage(src: string) {
  return new Promise<void>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = reject
    img.src = src
  })
}
