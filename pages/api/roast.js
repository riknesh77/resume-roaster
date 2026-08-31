import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../lib/auth';
import { prisma } from '../../lib/db';
import { analyzeResume } from '../../lib/groq';
import { parsePDF } from '../../lib/pdfParser';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const config = { api: { bodyParser: false } };

function readRequest(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooLarge = false;
    req.on('data', (chunk) => {
      if (tooLarge) return;
      size += chunk.length;
      if (size > MAX_FILE_SIZE) {
        tooLarge = true;
        reject(Object.assign(new Error('PDF must be 5 MB or smaller.'), { status: 413 }));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!tooLarge) resolve(Buffer.concat(chunks));
    });
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.id) return res.status(401).json({ error: 'Please sign in before uploading a resume.' });

  const contentType = String(req.headers['content-type'] || '').split(';')[0].toLowerCase();
  if (contentType !== 'application/pdf') return res.status(415).json({ error: 'Only PDF files are accepted.' });

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_FILE_SIZE) return res.status(413).json({ error: 'PDF must be 5 MB or smaller.' });

  try {
    const buffer = await readRequest(req);
    if (!buffer.length) return res.status(400).json({ error: 'The uploaded PDF is empty.' });
    if (buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      return res.status(400).json({ error: 'The uploaded file is not a valid PDF.' });
    }

    let resumeText;
    try {
      resumeText = await parsePDF(buffer);
    } catch {
      return res.status(400).json({ error: 'This PDF could not be read. Try exporting it again.' });
    }
    if (!resumeText) {
      return res.status(400).json({ error: 'No readable text was found. Scanned image-only PDFs are not supported.' });
    }

    const analysis = await analyzeResume(resumeText.slice(0, 50000));
    let fileName = 'resume.pdf';
    try {
      fileName = decodeURIComponent(String(req.headers['x-file-name'] || fileName));
    } catch {}
    fileName = fileName.replace(/[\r\n]/g, '').slice(0, 200);

    const saved = await prisma.resumeAnalysis.create({
      data: { userId: session.user.id, fileName, resumeText, ...analysis },
      select: { id: true },
    });
    return res.status(201).json({ id: saved.id });
  } catch (error) {
    console.error('Resume analysis failed:', error);
    const status = error.status || 500;
    return res.status(status).json({
      error: status < 500 ? error.message : 'The resume could not be analyzed. Please try again.',
    });
  }
}
