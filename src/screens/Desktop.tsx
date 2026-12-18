import { useMemo } from 'react'
import { encode } from 'uqr'
import { QrSlot } from '../components/QrSlot'

/** QR code of the current page, black modules on the white slot. */
function QrCode({ text, size }: { text: string; size: number }) {
  const { path, count } = useMemo(() => {
    const { data, size: count } = encode(text, { border: 0, ecc: 'M' })
    let d = ''
    data.forEach((row, y) => row.forEach((on, x) => on && (d += `M${x} ${y}h1v1h-1z`)))
    return { path: d, count }
  }, [text])
  return (
    <svg width={size} height={size} viewBox={`0 0 ${count} ${count}`} shapeRendering="crispEdges" aria-hidden>
      <path d={path} className="fill-black" />
    </svg>
  )
}

/** Figma: 00 Desktop — mobile only (63:590). Shown on anything wider than a phone. */
export function Desktop() {
  const url = window.location.origin + '/'
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-7 bg-gray-900 p-5 text-center">
      <p className="text-title text-white">RideWise</p>
      <h1 className="text-display text-lime-500">📞 Phone only.</h1>
      <p className="text-subtitle text-white">
        This quiz works on mobile devices only.
        <br />
        Open this page on your phone.
      </p>
      <QrSlot>
        <QrCode text={url} size={140} />
      </QrSlot>
      <p className="text-body text-gray-300">Scan to open on your phone</p>
    </main>
  )
}
