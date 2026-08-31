import Head from 'next/head';
import { getServerSession } from 'next-auth/next';
import Header from '../components/Header';
import UploadDropzone from '../components/UploadDropzone';
import { authOptions } from '../lib/auth';

export default function UploadPage() {
  return (
    <><Head><title>Upload your resume · AI Resume Roaster</title></Head><Header />
      <main className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <div className="mb-9 text-center"><span className="text-sm font-bold uppercase tracking-[0.2em] text-ink/45">Step one</span><h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Let’s see what you’ve got.</h1><p className="mx-auto mt-4 max-w-xl leading-7 text-ink/60">Upload a text-based PDF. We’ll extract the content, analyze it, and save the feedback to your account.</p></div>
        <UploadDropzone />
      </main>
    </>
  );
}

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);
  if (!session) return { redirect: { destination: '/', permanent: false } };
  return { props: { session } };
}
