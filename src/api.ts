/**
 * Sends the answers to Supabase: one insert into `submissions`, nothing is read
 * back. Scoring happens in the database (see supabase/schema.sql).
 * Only the project URL and the publishable (anon) key are used here.
 */
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isBackendConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY)

export async function submitAnswers(payload: {
  clientId: string
  name: string
  answers: string[]
}): Promise<void> {
  if (!isBackendConfigured) {
    if (import.meta.env.DEV) {
      // Local development without a database: pretend it worked.
      await new Promise((r) => setTimeout(r, 800))
      return
    }
    throw new Error('Supabase is not configured')
  }

  const res = await fetch(`${SUPABASE_URL!.replace(/\/+$/, '')}/rest/v1/submissions`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY!,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      client_id: payload.clientId,
      name: payload.name,
      answers: payload.answers,
    }),
    signal: AbortSignal.timeout(15000),
  })

  // 409 = this device already submitted (e.g. a retry after a lost response): that's a success.
  if (res.ok || res.status === 409) return
  throw new Error(`Submit failed: ${res.status}`)
}
