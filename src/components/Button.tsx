import type { ButtonHTMLAttributes } from 'react'
import { cx } from './cx'
import { Spinner } from './Spinner'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  /** Primary only: shows the spinner and blocks taps. */
  loading?: boolean
  /** Styleguide only: render the Pressed state without a tap. */
  pressed?: boolean
}

/** Figma: Button (51:154). 56 high, radius 8, Label 16. */
export function Button({
  variant = 'primary',
  loading = false,
  pressed = false,
  disabled,
  className,
  children,
  onClick,
  type = 'button',
  ...rest
}: ButtonProps) {
  const primary = variant === 'primary'
  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={loading ? undefined : onClick}
      className={cx(
        'inline-flex h-14 shrink-0 select-none items-center justify-center gap-2.5 rounded-md px-5 text-label whitespace-nowrap',
        primary
          ? 'bg-lime-500 text-black disabled:bg-gray-600 disabled:text-gray-400'
          : 'bg-gray-800 text-white disabled:text-gray-400',
        !disabled && !loading && (primary ? 'active:bg-lime-500/80' : 'active:bg-gray-600'),
        pressed && (primary ? 'bg-lime-500/80' : 'bg-gray-600'),
        className,
      )}
      {...rest}
    >
      {loading && <Spinner size={18} />}
      {children}
    </button>
  )
}
