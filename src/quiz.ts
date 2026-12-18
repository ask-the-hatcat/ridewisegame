/** Number of questions in the quiz. */
export const TOTAL = 16

/** Hint image for question index 0…15 → /hints/01.webp … /hints/16.webp */
export function hintSrc(index: number) {
  return `/hints/${String(index + 1).padStart(2, '0')}.webp`
}

/** Hint number as shown in alt text: "01" … "16". */
export function hintNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}
