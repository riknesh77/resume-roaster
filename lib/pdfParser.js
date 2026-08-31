import pdf from 'pdf-parse';

export async function parsePDF(buffer) {
  const result = await pdf(buffer);
  return result.text.replace(/\u0000/g, '').replace(/[ \t]+\n/g, '\n').trim();
}
