import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white font-bold text-lg">
                FJ
              </div>
              <span className="text-lg font-semibold text-foreground">
                Fizjo<span className="text-primary">Jasio</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Profesjonalna fizjoterapia i rehabilitacja. Pomagamy wrócić do pełni
              sprawności od 2015 roku.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground">Nawigacja</h4>
            <ul className="mt-4 space-y-2">
              {[
                { href: "#o-nas", label: "O nas" },
                { href: "#uslugi", label: "Usługi" },
                { href: "#kontakt", label: "Kontakt" },
                { href: "/blog", label: "Blog" },
              ].map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("#") ? (
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-foreground">Usługi</h4>
            <ul className="mt-4 space-y-2">
              {[
                "Terapia manualna",
                "Rehabilitacja sportowa",
                "Fizjoterapia ortopedyczna",
                "Kinesiotaping",
                "Masaż leczniczy",
              ].map((s) => (
                <li key={s}>
                  <span className="text-sm text-muted-foreground">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-foreground">Kontakt</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>ul. Przykładowa 10</li>
              <li>30-000 Kraków</li>
              <li className="pt-2">
                <a href="tel:+48123456789" className="transition-colors hover:text-primary">
                  +48 123 456 789
                </a>
              </li>
              <li>
                <a href="mailto:kontakt@fizjojasio.pl" className="transition-colors hover:text-primary">
                  kontakt@fizjojasio.pl
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} FizjoJasio. Wszelkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}
