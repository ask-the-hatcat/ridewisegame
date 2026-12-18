import { useLayoutEffect, useRef, useState } from 'react'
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

  useLayoutEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div className="flex h-full flex-col">
      <TopBar onBack={onBack} />
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-5 pt-6">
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
