import { useRef, useState } from 'react';
import { useRouter } from 'next/router';

const MAX_SIZE = 5 * 1024 * 1024;

export default function UploadDropzone() {
  const inputRef = useRef(null);
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function chooseFile(nextFile) {
    setError('');
    if (!nextFile) return;
    if (nextFile.type !== 'application/pdf' && !nextFile.name.toLowerCase().endsWith('.pdf')) {
      setFile(null); setError('Please choose a PDF file.'); return;
    }
    if (nextFile.size > MAX_SIZE) {
      setFile(null); setError('Your PDF must be 5 MB or smaller.'); return;
    }
    setFile(nextFile);
  }

  async function submit() {
    if (!file || loading) return;
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/pdf', 'X-File-Name': encodeURIComponent(file.name) },
        body: file,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Upload failed.');
      await router.push(`/feedback/${data.id}`);
    } catch (uploadError) {
      setError(uploadError.message); setLoading(false);
    }
  }

  return (
    <div className="card p-5 sm:p-8">
      <div
        role="button" tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => (event.key === 'Enter' || event.key === ' ') && inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => { event.preventDefault(); chooseFile(event.dataTransfer.files[0]); }}
        className="cursor-pointer rounded-2xl border-2 border-dashed border-ink/20 bg-cream/70 px-6 py-14 text-center transition hover:border-ink/40"
      >
        <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(event) => chooseFile(event.target.files[0])} />
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-lime text-2xl">↑</div>
        <p className="text-lg font-bold">{file ? file.name : 'Drop your resume here'}</p>
        <p className="mt-2 text-sm text-ink/55">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'or click to browse · PDF only · maximum 5 MB'}</p>
      </div>
      {error && <p role="alert" className="mt-4 rounded-xl bg-coral/15 px-4 py-3 text-sm font-medium text-red-800">{error}</p>}
      <button onClick={submit} disabled={!file || loading} className="btn-primary mt-5 w-full">
        {loading ? 'Reading, roasting, and rewriting…' : 'Roast my resume'}
      </button>
      {loading && <p className="mt-3 text-center text-sm text-ink/55">This usually takes less than a minute. Please keep this page open.</p>}
    </div>
  );
}
