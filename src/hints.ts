// How each hint is drawn in the photo slot, copied from the Figma frame
// "Hint images — to approve" (51:626). Each hint there is a 400 × 400 square;
// here that square is scaled to fit the slot (the slot's shorter side), and the
// hint's background color fills the rest of the slot, so it runs edge to edge
// on any phone, keyboard open or closed.
//
// Boxes are in the square's units (0…400): [x, y, width, height].

export type Box = [number, number, number, number]

export type HintArt = {
  /** Fills the whole slot. */
  bg: string
  /** Where the 400 square sits in the slot. Default: centered. */
  anchor?: 'center' | 'top-left'
  /** A photo that fills the whole slot and is cropped to fit. */
  cover?: string
  /** Pictures placed in the square. */
  images?: { src: string; box: Box; fit?: 'cover' | 'fill' }[]
  /** Text centered in the square, Inter Black, line height 90 %, tracking −5 %. */
  text?: { lines: string[]; size: number; color: string }
  /** Optional clue shown in the chip in place of the default question. */
  hint?: string
}

/** The chip's text when a hint has no clue of its own. */
export const DEFAULT_CHIP = 'What brand is this?'

const h = (file: string) => `/hints/${file}`

export const HINTS: HintArt[] = [
  /* 01 */ { bg: '#ffffff', text: { lines: ['READY', 'TO RACE'], size: 78, color: '#000000' } },
  /* 02 */ { bg: '#ffffff', images: [{ src: h('02.webp'), box: [0, 0, 400, 400], fit: 'cover' }] },
  /* 03 */ { bg: '#000000', images: [{ src: h('03.webp'), box: [0, 66.3, 400, 267.4] }] },
  /* 04 */ { bg: '#2a2a2a', cover: h('04.webp') },
  /* 05 */ { bg: '#2a2a2a', cover: h('05.webp'), text: { lines: ['3'], size: 260, color: '#ffffff' } },
  /* 06 */ { bg: '#111111', text: { lines: ['46'], size: 260, color: '#ffe600' } },
  /* 07 */ {
    bg: '#ee1c25',
    anchor: 'top-left',
    images: [{ src: h('07.svg'), box: [0, 0, 600, 400] }],
    hint: "KTM's partner",
  },
  /* 08 */ { bg: '#f2f2f2', text: { lines: ['701'], size: 190, color: '#000000' } },
  /* 09 */ {
    bg: '#171717',
    images: [{ src: h('09.webp'), box: [64, 25, 272, 350] }],
    hint: '… are red, Yamahas are blue',
  },
  /* 10 */ { bg: '#2a2a2a', images: [{ src: h('10.webp'), box: [68, 117, 264, 166] }] },
  /* 11 */ { bg: '#111111', text: { lines: ['1903'], size: 150, color: '#ffffff' }, hint: 'Old and loud' },
  /* 12 */ {
    bg: '#2a2a2a',
    cover: h('12.webp'),
    images: [{ src: h('12-mark.svg'), box: [166.5, 166.5, 67, 67] }],
  },
  /* 13 */ { bg: '#ffffff', images: [{ src: h('13.webp'), box: [42, 42, 316, 316] }] },
  /* 14 */ { bg: '#2a2a2a', cover: h('14.webp') },
  /* 15 */ { bg: '#c7ff00', text: { lines: ['V4'], size: 260, color: '#000000' }, hint: 'Not a Ducati' },
  /* 16 */ { bg: '#2a2a2a', cover: h('16.webp') },
]

/** Every file a hint needs, so it can be loaded (and preloaded) before it shows. */
export function hintFiles(index: number): string[] {
  const art = HINTS[index]
  if (!art) return []
  return [...(art.cover ? [art.cover] : []), ...(art.images ?? []).map((i) => i.src)]
}
