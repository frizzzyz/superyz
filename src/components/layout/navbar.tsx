import Link from "next/link";
import { nav } from "@/content/site";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/shared/logo";

export function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="superYZ — beranda">
          <Logo light />
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-white/65 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#kontak"
          className="hidden rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-[var(--accent-strong)] sm:inline-flex"
        >
          Mulai proyek
        </a>

        <details className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-sm text-white [&::-webkit-details-marker]:hidden">
            Menu
            <span className="text-white/50 transition-transform group-open:rotate-180">
              ↓
            </span>
          </summary>
          <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-white/10 bg-neutral-950 p-2 shadow-lg">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-xl px-3 py-2.5 text-sm text-white/75 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              className="mt-1 block rounded-xl bg-[var(--accent)] px-3 py-2.5 text-sm font-medium text-neutral-950"
            >
              Mulai proyek
            </a>
          </div>
        </details>
      </Container>
    </header>
  );
}
