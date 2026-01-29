import Link from "next/link";

import { siteConfig } from "@/config/site";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-sand/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-midnight"
          aria-label="Carlos Franco home"
        >
          {siteConfig.shortName}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-steel md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-midnight"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full bg-midnight px-4 py-2 text-sm font-semibold text-white transition hover:bg-ocean"
        >
          Contact
        </Link>
      </div>
      <nav className="border-t border-white/40 bg-white/70 px-6 py-3 text-sm text-steel md:hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap gap-4">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-midnight"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;
