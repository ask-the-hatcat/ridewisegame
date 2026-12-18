import lattice from '../assets/icons/lattice.svg'
import { cx, positioned } from './cx'

/**
 * Figma: Example card (83:607). Intro example, shown as a tilted pair.
 * The emoji glyph is 84 px and the picture side has a dark gradient, as drawn.
 */
export function ExampleCard({
  side,
  corner = true,
  className,
}: {
  side: 'picture' | 'answer'
  /** The lime upside-down "?" in the corner. The Intro hides it (in Figma it sits under the answer card). */
  corner?: boolean
  className?: string
}) {
  if (side === 'picture') {
    return (
      <div
        className={cx(
          positioned(className),
          'flex h-[210px] w-[150px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl bg-linear-to-b from-[#2e2e2e] to-[#0e0e0e] shadow-card',
          className,
        )}
      >
        <span aria-hidden className="text-[84px] leading-[112px] tracking-[-0.04em]">
          🥷
        </span>
        <span aria-hidden className="absolute top-2.5 left-3.5 text-title text-white">
          ?
        </span>
        {corner && (
          <span aria-hidden className="absolute top-[171px] left-[121px] rotate-180 text-title text-lime-500">
            ?
          </span>
        )}
      </div>
    )
  }
  return (
    <div
      className={cx(
        positioned(className),
        'flex h-[210px] w-[150px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl bg-green-500 shadow-card',
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 overflow-hidden opacity-16">
        <img src={lattice} alt="" className="absolute top-[-0.35px] left-[-210px] h-[210.7px] w-[570.7px] max-w-none" />
      </div>
      <span aria-hidden className="absolute top-3.5 left-[18px] text-title text-white">
        ✓
      </span>
      <p className="relative text-title text-white">Kawasaki</p>
    </div>
  )
}
