import { useRouter } from "@tanstack/react-router";

export function DefaultErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  return (
    <main className="studio-canvas flex min-h-screen items-center justify-center px-4 text-zinc-100">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-[#f4e3a3]">
          Unexpected Error
        </p>
        <h1 className="display-type mt-2 text-5xl">SOMETHING WENT WRONG</h1>
        <p className="mt-3 text-sm text-zinc-400">
          An unexpected error occurred. Please try again.
        </p>
        {import.meta.env.DEV && error.message && (
          <pre className="mt-4 max-h-40 overflow-auto rounded-xl border border-red-500/30 bg-red-950/40 p-3 text-left font-mono text-xs text-red-300">
            {error.message}
          </pre>
        )}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-press rounded-full bg-[#f4e3a3] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141518]"
          >
            Try again
          </button>
          <a
            href="/"
            className="pdf-pill px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}
