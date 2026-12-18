import type { Box, HintArt as Art } from '../hints'
import { cx } from './cx'

/** A box in the 400 square → CSS percentages. */
function place([x, y, w, h]: Box) {
  return { left: `${x / 4}%`, top: `${y / 4}%`, width: `${w / 4}%`, height: `${h / 4}%` }
}

/**
 * Draws one hint (see src/hints.ts): the background fills the slot, a cover
 * photo fills it too, and the Figma 400 square is scaled to the slot's shorter
 * side with its pictures and text in place. `query` is added to file URLs so
 * that Reload fetches them again.
 */
export function HintArt({ art, query = '', label }: { art: Art; query?: string; label: string }) {
  const square = 'min(100cqw, 100cqh)'
  return (
    <div
      role="img"
      aria-label={label}
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ backgroundColor: art.bg }}
    >
      {art.cover && (
        <img src={art.cover + query} alt="" className="absolute inset-0 size-full object-cover" />
      )}
      <div
        className={cx('absolute [container-type:inline-size]', art.anchor === 'top-left' ? 'top-0 left-0' : 'inset-0 m-auto')}
        style={{ width: square, height: square }}
      >
        {art.images?.map((img) => (
          <img
            key={img.src}
            src={img.src + query}
            alt=""
            className={cx('absolute max-w-none', img.fit === 'cover' ? 'object-cover' : 'object-fill')}
            style={place(img.box)}
          />
        ))}
        {art.text && (
          <p
            aria-hidden
            className="absolute inset-0 flex flex-col items-center justify-center text-center whitespace-nowrap select-none"
            style={{
              color: art.text.color,
              fontSize: `${art.text.size / 4}cqw`,
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: '-0.05em',
            }}
          >
            {art.text.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        )}
      </div>
    </div>
  )
}
