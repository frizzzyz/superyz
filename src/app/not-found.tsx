import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--background)] px-6 text-center">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Mungkin linknya salah, atau halaman ini belum dibuat.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl bg-neutral-950 px-5 py-3 text-sm font-medium text-white"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
