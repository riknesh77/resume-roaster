# Project walkthrough

The application uses the existing Next.js Pages Router structure.

1. `pages/index.js` signs the user in through Google and NextAuth.
2. `pages/upload.js` protects the upload screen on the server.
3. `components/UploadDropzone.jsx` sends PDF bytes to `pages/api/roast.js`.
4. The API route confirms the session, MIME type, 5 MB limit, and PDF signature.
5. `lib/pdfParser.js` extracts text with `pdf-parse`.
6. `lib/groq.js` requests JSON feedback and normalizes its fields.
7. Prisma saves the analysis in Supabase PostgreSQL.
8. `pages/feedback/[id].js` loads the result only when it belongs to the signed-in user.

See `README.md` for setup instructions.
