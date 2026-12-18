# Moto IQ

Mobile-only quiz for the RideWise moto community. The full project brief is in
[CLAUDE.md](./CLAUDE.md).

## Develop

```bash
npm install
```

```bash
npm run dev
```

Without Supabase settings the dev server pretends the submit succeeded.
`/styleguide` shows every component and state.

## Deploy

Cloudflare Pages builds `main`: build command `npm run build`, output directory `dist`.

## Supabase (answers and scoring)

1. Create a free project at supabase.com.
2. SQL Editor → New query → paste [`supabase/schema.sql`](./supabase/schema.sql) → Run.
3. Table Editor → `answer_key`: one row per question (`question` 1–16), `accepted` = every
   spelling that counts, e.g. `{"First spelling","second spelling"}`. Matching ignores case,
   spaces at the ends and double spaces.
4. Project Settings → API: copy the Project URL and the publishable (anon) key.
5. Cloudflare Pages → Settings → Variables and Secrets (Production):
   `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Then redeploy.
6. Scores: SQL Editor → `select name, score, created_at from results;`

The public key can only insert a submission: it cannot read submissions, the answer key or
the scores. Never put the service-role key or the database password in the app or the repo.

## Hint images

Each hint is described in `src/hints.ts`, copied from the Figma frame
“Hint images — to approve”: background color, a photo that fills the slot, pictures
placed in the 400 × 400 square, and text (drawn in code, Inter Black). The square is
scaled to the slot's shorter side and the background fills the rest, so a hint looks
edge to edge on any phone, keyboard open or closed.

To replace picture files, name them starting with the hint number (`05.png`,
`12-mark.svg`) and run:

```bash
npm run hints -- path/to/folder
```

Pictures become WebP in `public/hints/`, SVGs are copied as is.

## Counting GIF

`public/counting.webp` — the GIF converted to animated WebP (about 6× lighter). To swap it:

```bash
node -e "require('sharp')('new.gif',{animated:true}).webp({quality:80,effort:6}).toFile('public/counting.webp')"
```
