import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { TopBar } from '../components/TopBar'

export const NAME_MAX = 40

/** Figma: 01b Name — empty (60:384) / typed (60:466). */
export function Name({
  initialName,
  onBack,
  onNext,
}: {
  initialName: string
  onBack: () => void
  onNext: (name: string) => void
}) {
  const [value, setValue] = useState(initialName)
  const inputRef = useRef<HTMLInputElement>(null)
  const trimmed = value.trim()
  const boxRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const scale = useFitHeight(boxRef, textRef)

  useLayoutEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={onBack} />
      {/* With the keyboard open on a short phone the headline shrinks instead of being cut. */}
      <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden px-5 pt-6">
        <div ref={textRef} className="flex origin-top-left flex-col gap-3" style={{ transform: `scale(${scale})` }}>
          <h1 className="text-display text-lime-500">
            😈
            <br />
            Who’s
            <br />
            playing?
          </h1>
          <p className="text-body text-gray-300">
            Type your name or team name.
            <br />
            It goes into the results table.
          </p>
        </div>
      </div>
      <form
        className="flex shrink-0 gap-2 px-5 pt-3 pb-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (trimmed) onNext(trimmed)
        }}
      >
        <Input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Name"
          aria-label="Your name or team name"
          maxLength={NAME_MAX}
          autoComplete="off"
          autoCapitalize="words"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          className="min-w-0 flex-1"
        />
        {/* pointerdown is cancelled so the input keeps focus and the keyboard stays open */}
        <Button type="submit" disabled={!trimmed} onPointerDown={(e) => e.preventDefault()}>
          Next
        </Button>
      </form>
    </div>
  )
}

/** Scale that makes `content` (at full size) fit the height left in `box` under its top padding. */
function useFitHeight(box: RefObject<HTMLElement | null>, content: RefObject<HTMLElement | null>) {
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const b = box.current
    const c = content.current
    if (!b || !c) return
    const update = () => {
      const room = b.clientHeight - parseFloat(getComputedStyle(b).paddingTop) - 8
      const need = c.offsetHeight // layout size, not affected by the transform
      setScale(Math.max(0.5, Math.min(1, room / (need || 1))))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(b)
    ro.observe(c)
    return () => ro.disconnect()
  }, [box, content])
  return scale
}
