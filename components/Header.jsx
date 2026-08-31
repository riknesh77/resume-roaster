import Link from 'next/link';
import { signIn, signOut, useSession } from 'next-auth/react';

export default function Header() {
  const { data: session, status } = useSession();
  return (
    <header className="border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-black tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-lg text-lime">R</span>
          AI Resume Roaster
        </Link>
        <div className="flex items-center gap-3">
          {session && <Link href="/upload" className="hidden text-sm font-semibold sm:block">Roast a resume</Link>}
          {status !== 'loading' && (session ? (
            <button onClick={() => signOut({ callbackUrl: '/' })} className="btn-secondary text-sm">Sign out</button>
          ) : (
            <button onClick={() => signIn('google', { callbackUrl: '/upload' })} className="btn-secondary text-sm">Sign in</button>
          ))}
        </div>
      </div>
    </header>
  );
}
