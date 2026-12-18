import { useEffect, useLayoutEffect, useRef } from 'react'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Photo } from '../components/Photo'
import { Progress } from '../components/Progress'
import type { SegmentState } from '../components/ProgressSegment'
import { TopBar } from '../components/TopBar'
import { hintNumber, hintSrc, TOTAL } from '../quiz'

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

  useLayoutEffect(() => {
    inputRef.current?.focus()
  }, [index])

  // Preload the next hint while the player types.
  useEffect(() => {
    if (index + 1 < TOTAL) new Image().src = hintSrc(index + 1)
  }, [index])

  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={index > 0 ? onBack : undefined} counter={{ current: index + 1, total: TOTAL }} />
      <Progress states={segments} />
      <div className="flex min-h-0 flex-1 flex-col px-5 py-3">
        <Photo src={hintSrc(index)} alt={`Hint ${hintNumber(index)}`} className="min-h-0 flex-1" />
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
          autoComplete="off"
          autoCapitalize="words"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint={isLast ? 'done' : 'next'}
          className="min-w-0 flex-1"
        />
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
