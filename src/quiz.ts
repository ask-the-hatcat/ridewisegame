/** Number of questions in the quiz. */
export const TOTAL = 16

/** Longest answer the player can type (the database checks the same limit). */
export const ANSWER_MAX = 60

/** Hint image for question index 0…15 → /hints/01.webp … /hints/16.webp */
export function hintSrc(index: number) {
  return `/hints/${String(index + 1).padStart(2, '0')}.webp`
}

/** Hint number as shown in alt text: "01" … "16". */
export function hintNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}

/**
 * The GIF for the Counting screen. Put the file at public/counting.gif and set
 * this to '/counting.gif'; until then the GIF card shows its Figma placeholder.
 */
export const COUNTING_GIF: string | undefined = undefined

/** Confetti colors: lime/500, pink/500, yellow/500, blue/500, white (see index.css). */
export const CONFETTI_COLORS = ['#c7ff00', '#ff2e94', '#ffd600', '#00ccff', '#ffffff']
