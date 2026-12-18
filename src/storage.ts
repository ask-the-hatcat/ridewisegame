import { TOTAL } from './quiz'

export type Screen = 'intro' | 'name' | 'question' | 'counting' | 'done'

export type Progress = {
  /** Random id of this player's device; the database accepts one submit per id. */
  clientId: string
  screen: Screen
  name: string
  index: number
  /** null = not reached yet, '' = skipped, text = answered. */
  answers: (string | null)[]
  drafts: string[]
  /** True once the server has the answers: the link then opens Done. */
  submitted: boolean
}

const KEY = 'motoiq:progress:v1'

function newClientId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

export function freshProgress(): Progress {
  return {
    clientId: newClientId(),
    screen: 'intro',
    name: '',
    index: 0,
    answers: Array(TOTAL).fill(null),
    drafts: Array(TOTAL).fill(''),
    submitted: false,
  }
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return freshProgress()
    const p = JSON.parse(raw) as Partial<Progress>
    const base = freshProgress()
    const ok =
      typeof p.clientId === 'string' &&
      Array.isArray(p.answers) &&
      p.answers.length === TOTAL &&
      Array.isArray(p.drafts) &&
      p.drafts.length === TOTAL
    if (!ok) return base
    const progress: Progress = {
      clientId: p.clientId!,
      screen: p.screen ?? 'intro',
      name: typeof p.name === 'string' ? p.name : '',
      index: Math.min(Math.max(Number(p.index) || 0, 0), TOTAL - 1),
      answers: p.answers!,
      drafts: p.drafts!,
      submitted: p.submitted === true,
    }
    if (progress.submitted) progress.screen = 'done'
    // A reload mid-quiz without a name goes back to the name step.
    if ((progress.screen === 'question' || progress.screen === 'counting') && !progress.name) {
      progress.screen = 'name'
    }
    if (progress.screen === 'done' && !progress.submitted) progress.screen = 'counting'
    return progress
  } catch {
    return freshProgress()
  }
}

export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p))
  } catch {
    // Private mode or full storage: the quiz still works, it just won't resume.
  }
}
