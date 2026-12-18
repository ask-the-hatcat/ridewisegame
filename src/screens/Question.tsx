import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Photo } from '../components/Photo'
import { Progress } from '../components/Progress'
import type { SegmentState } from '../components/ProgressSegment'
import { TopBar } from '../components/TopBar'
import hints from '../hints.json'
import { ANSWER_MAX, COUNTING_GIF, hintNumber, hintSrc, TOTAL } from '../quiz'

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
  const src = hintSrc(index) + (attempt ? `?r=${attempt}` : '')
  const [load, setLoad] = useState<{ src: string; state: LoadState }>({ src, state: 'loading' })
  const loadState: LoadState = load.src === src ? load.state : 'loading'

  useLayoutEffect(() => {
    inputRef.current?.focus()
  }, [index])

  // Preload the next hint while the player types (and the GIF before the end).
  useEffect(() => {
    if (index + 1 < TOTAL) new Image().src = hintSrc(index + 1)
    if (index >= TOTAL - 2 && COUNTING_GIF) new Image().src = COUNTING_GIF
  }, [index])

  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={index > 0 ? onBack : undefined} counter={{ current: index + 1, total: TOTAL }} />
      <Progress states={segments} />
      <div className="flex min-h-0 flex-1 flex-col px-5 py-3">
        <Photo
          state={loadState}
          src={src}
          fit={hints[index]?.fit === 'contain' ? 'contain' : 'cover'}
          background={(hints[index] as { background?: string } | undefined)?.background}
          alt={`Hint ${hintNumber(index)}`}
          onImageLoad={() => setLoad({ src, state: 'default' })}
          onImageError={() => setLoad({ src, state: 'error' })}
          onReload={() => setRetry({ index, n: attempt + 1 })}
          className="min-h-0 flex-1"
        />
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
