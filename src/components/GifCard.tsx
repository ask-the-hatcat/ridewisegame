import { cx, positioned } from './cx'

/** Figma: GIF card (83:608). 300 px, lime 3 px stroke, radius 16; the real GIF fills it. */
export function GifCard({ src, className }: { src?: string; className?: string }) {
  return (
    <div
      className={cx(
        positioned(className),
        'flex size-[300px] shrink-0 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border-3 border-lime-500 bg-gray-800 shadow-card',
        className,
      )}
    >
      {src ? (
        <img src={src} alt="" className="absolute inset-0 size-full object-cover" />
      ) : (
        <>
          <p className="text-display text-gray-400">GIF</p>
          <p className="text-caption text-gray-400">funny looping gif goes here</p>
        </>
      )}
    </div>
  )
}
