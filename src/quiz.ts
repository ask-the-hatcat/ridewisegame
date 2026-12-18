/** Number of questions in the quiz. */
export const TOTAL = 16

/** Longest answer the player can type (the database checks the same limit). */
export const ANSWER_MAX = 60

/** Hint number as shown in alt text: "01" … "16". */
export function hintNumber(index: number) {
  return String(index + 1).padStart(2, '0')
}

/** The looping GIF on the Counting screen (an animated WebP, lighter than the GIF). */
export const COUNTING_GIF: string | undefined = '/counting.webp'

/** Confetti colors: lime/500, pink/500, yellow/500, blue/500, white (see index.css). */
export const CONFETTI_COLORS = ['#c7ff00', '#ff2e94', '#ffd600', '#00ccff', '#ffffff']
