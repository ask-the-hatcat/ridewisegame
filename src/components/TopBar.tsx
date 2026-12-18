import { cx } from './cx'

type TopBarProps = {
  /** Without it the Back link is hidden but keeps its place. */
  onBack?: () => void
  /** Question counter on the right, e.g. 7 / 16. */
  counter?: { current: number; total: number }
  className?: string
}

/** Figma: Top bar (51:184). 44 high, side padding 20. */
export function TopBar({ onBack, counter, className }: TopBarProps) {
  return (
    <div className={cx('flex h-11 items-center justify-between px-5', className)}>
      <button
        type="button"
        onClick={onBack}
        disabled={!onBack}
        aria-hidden={!onBack || undefined}
        className={cx('text-body-bold text-white', !onBack && 'invisible')}
      >
        ← Back
      </button>
      {counter && (
        <p className="text-label">
          <span className="text-lime-500">{counter.current}</span>
          <span className="text-gray-300"> / {counter.total}</span>
        </p>
      )}
    </div>
  )
}
