import { useLayoutEffect, useState, type RefObject } from 'react'

/**
 * How much a block drawn at its Figma size (natW × natH) must shrink to fit
 * the box `ref` points at: 1 when it fits, less on small phones or with the
 * keyboard open. Pass natH = 0 to fit the width only.
 */
export function useFitScale(ref: RefObject<HTMLElement | null>, natW: number, natH = 0, min = 0.55) {
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      let s = Math.min(1, w / natW)
      if (natH) s = Math.min(s, h / natH)
      setScale(Math.max(min, s))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, natW, natH, min])
  return scale
}
