import { cx } from './cx'

/** Figma: Avatar (83:489). 56 px pink circle with an emoji (30 px glyph, as drawn). */
export function Avatar({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cx(
        'flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-pink-500',
        className,
      )}
    >
      <span className="text-[30px] leading-normal text-black">🏴‍☠️</span>
    </div>
  )
}
