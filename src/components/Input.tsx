import { forwardRef, type InputHTMLAttributes } from 'react'
import { cx } from './cx'

/*
 * Figma: Input (51:169). 56 high, radius 8, gray/800 surface.
 * The stroke is drawn inside (inset ring), like in Figma, so the text
 * does not move when the stroke goes from 1 to 2 px.
 */
const base = 'flex h-14 items-center rounded-md bg-gray-800 px-4 ring-inset'
const ringIdle = 'ring-1 ring-gray-600'
const ringFocus = 'ring-2 ring-lime-500'
const ringError = 'ring-2 ring-red-500'

type InputProps = InputHTMLAttributes<HTMLInputElement> & { error?: boolean }

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { error = false, className, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      aria-invalid={error || undefined}
      className={cx(
        base,
        'w-full appearance-none text-body-bold text-white caret-lime-500 outline-none placeholder:text-body placeholder:text-gray-400',
        error ? ringError : cx(ringIdle, 'focus:ring-2 focus:ring-lime-500'),
        className,
      )}
      {...rest}
    />
  )
})

export type InputState = 'empty' | 'focused' | 'typing' | 'filled' | 'error'

/**
 * Styleguide only: a static picture of one Input state, cursor included,
 * exactly as drawn in Figma. Screens use <Input>.
 */
export function InputPreview({
  state,
  value,
  placeholder,
  className,
}: {
  state: InputState
  value: string
  placeholder: string
  className?: string
}) {
  const hasText = state === 'typing' || state === 'filled'
  const focused = state === 'focused' || state === 'typing'
  const cursor = <span aria-hidden className="h-6 w-0.5 shrink-0 bg-lime-500" />
  return (
    <div
      className={cx(
        base,
        'gap-0.5',
        state === 'error' ? ringError : focused ? ringFocus : ringIdle,
        className,
      )}
    >
      {state === 'focused' && cursor}
      <span className={hasText ? 'text-body-bold text-white' : 'text-body text-gray-400'}>
        {hasText ? value : placeholder}
      </span>
      {state === 'typing' && cursor}
    </div>
  )
}
