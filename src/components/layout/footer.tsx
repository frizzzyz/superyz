import Link from "next/link";
import { nav, site } from "@/content/site";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/shared/logo";

export function Footer() {
  return (
    <footer className="border-t border-neutral-300/80 bg-white/20">
      <Container className="py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" aria-label="superYZ — beranda">
              <Logo />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              {site.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <p className="font-medium text-neutral-950">Navigasi</p>
              <ul className="mt-3 space-y-2 text-neutral-600">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="hover:text-neutral-950">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-medium text-neutral-950">Kontak</p>
              <ul className="mt-3 space-y-2 text-neutral-600">
                <li>
                  <a href="#kontak" className="hover:text-neutral-950">
                    Form konsultasi
                  </a>
                </li>
                <li>{site.city}</li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-neutral-950">Jam kerja</p>
              <p className="mt-3 text-neutral-600">{site.operatingHours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-300 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. Semua hak dilindungi.
          </p>
          <p>Dibuat untuk bisnis yang ingin terlihat lebih serius.</p>
        </div>
      </Container>

      <div aria-hidden className="overflow-hidden px-5 pb-4 sm:px-8">
        <p className="select-none text-[17vw] font-semibold leading-none tracking-[-0.06em] text-neutral-950/[0.045]">
          {site.name}
        </p>
      </div>
    </footer>
  );
}
