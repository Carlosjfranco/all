import Link from "next/link";

import { siteConfig } from "@/config/site";

const Footer = () => {
  return (
    <footer className="border-t border-white/30 bg-white/80">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-midnight">{siteConfig.name}</p>
          <p className="text-sm text-steel">
            Practical technology guidance, automation, and digital solutions that drive measurable business results.
          </p>
          <div className="text-sm text-steel">
            <p>{siteConfig.phone}</p>
            <p>{siteConfig.email}</p>
            <p>{siteConfig.domain}</p>
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-midnight">Navigate</p>
          <ul className="space-y-2 text-sm text-steel">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-midnight">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-midnight">Let’s Connect</p>
          <div className="flex flex-col gap-3 text-sm">
            <Link
              href={siteConfig.whatsapp}
              className="rounded-full border border-midnight px-4 py-2 text-center font-semibold text-midnight transition hover:bg-midnight hover:text-white"
            >
              WhatsApp
            </Link>
            <Link
              href={`mailto:${siteConfig.email}`}
              className="rounded-full border border-midnight px-4 py-2 text-center font-semibold text-midnight transition hover:bg-midnight hover:text-white"
            >
              Email
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/50 py-4 text-center text-xs text-steel">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
