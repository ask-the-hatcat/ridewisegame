/** Joins class names, skipping falsy values. */
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

/**
 * A component's own `relative` unless the caller positions it (`absolute` / `fixed`),
 * so a passed position is not overridden by the default.
 */
export function positioned(className?: string) {
  return className && /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className) ? '' : 'relative'
}
