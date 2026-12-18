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

Name the 16 files so they start with `01` … `16`, then:

```bash
npm run hints -- path/to/folder
```

They become `public/hints/01.webp` … `16.webp` (up to 1050 px) plus `src/hints.json`.
The script looks at each picture's edges:

- solid-color or transparent background → the whole picture is shown, centered, and the
  rest of the photo slot is painted that color, so it looks edge to edge on any phone,
  keyboard open or closed. Best for graphics: object in the middle, some padding around it.
- anything else (a photo) → fills the slot and is cropped, so keep the subject in the middle.

## Counting GIF

Put the file at `public/counting.gif` and set `COUNTING_GIF = '/counting.gif'` in
`src/quiz.ts`.
