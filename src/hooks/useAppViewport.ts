import { useEffect } from 'react'

/**
 * Keeps --app-height / --app-top equal to the visible part of the page, so the
 * layout ends right above the on-screen keyboard and does not jump when it opens.
 */
export function useAppViewport() {
  useEffect(() => {
    const vv = window.visualViewport
    const root = document.documentElement
    const update = () => {
      root.style.setProperty('--app-height', `${vv ? vv.height : window.innerHeight}px`)
      root.style.setProperty('--app-top', `${vv ? vv.offsetTop : 0}px`)
    }
    update()
    vv?.addEventListener('resize', update)
    vv?.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      vv?.removeEventListener('resize', update)
      vv?.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
}

/** True on anything wider than a phone (the "Phone only" screen threshold). */
export const DESKTOP_QUERY = '(min-width: 521px)'
