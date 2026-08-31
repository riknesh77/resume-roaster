# AI Resume Roaster

AI Resume Roaster is a deliberately simple certification project built with Next.js Pages Router, Tailwind CSS, Groq, `pdf-parse`, NextAuth.js, Prisma, and Supabase PostgreSQL.

Signed-in users upload a text-based PDF resume (maximum 5 MB). The server extracts its text, asks Groq for structured feedback, validates the response, stores it, and displays a private results dashboard.

## Features

- Google authentication with database-backed NextAuth sessions
- Server-side PDF type, signature, and size validation
- Resume text extraction with `pdf-parse`
- Predictable Groq JSON output with application-level normalization
- Score, roast, strengths, weaknesses, action plan, and safe bullet rewrites
- User-owned analyses stored through Prisma in Supabase PostgreSQL
- Responsive Tailwind interface

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in every required value.

3. Create the database tables in Supabase:

   ```bash
   npm run prisma:push
   ```

4. Start the application:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

## External service setup

### Supabase

Create a project, open **Project Settings → Database**, and copy the pooled and direct PostgreSQL connection strings. Put the pooled transaction connection in `DATABASE_URL` and the direct/session connection in `DIRECT_URL`. URL-encode special characters in the database password. Run `npm run prisma:push` once the variables are configured.

Supabase Auth and Storage are not used; NextAuth handles authentication and uploaded PDFs are processed in memory rather than stored.

### Google OAuth

In Google Cloud Console, configure an OAuth consent screen and create an **OAuth client ID** of type **Web application**. Add:

- Authorized JavaScript origin: `http://localhost:3000`
- Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

Copy the client ID and secret into the environment file. Add the production origin and callback URL later when deploying.

### Groq

Create an API key in the Groq console and save it as `GROQ_API_KEY`. The key is only read by the server. `GROQ_MODEL` is optional and defaults to `llama-3.3-70b-versatile`.

Generate `NEXTAUTH_SECRET` with `openssl rand -base64 32` or another cryptographically secure secret generator.

## Scripts

- `npm run dev` — run the development server
- `npm run build` — create a production build
- `npm start` — serve the production build
- `npm run prisma:generate` — generate Prisma Client
- `npm run prisma:push` — apply the Prisma schema to Supabase

## Limitations

- Image-only/scanned PDFs require OCR and are intentionally unsupported.
- The LLM receives at most the first 50,000 extracted characters.
- AI feedback should be reviewed by a person before changing a resume.
