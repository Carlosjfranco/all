import Image from "next/image";

import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Portfolio",
  description: "Case studies and digital projects delivered by Carlos Franco."
};

export default function PortfolioPage() {
  return (
    <div>
      <section className="section-padding">
        <div className="mx-auto w-full max-w-6xl space-y-8">
          <SectionHeading
            title="Portfolio & Case Studies"
            subtitle="A snapshot of practical systems, automation, and digital solutions delivered for business teams."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {siteConfig.caseStudies.map((caseStudy) => (
              <article key={caseStudy.title} className="card">
                <div className="relative h-44 w-full overflow-hidden rounded-2xl">
                  <Image
                    src={caseStudy.image}
                    alt={caseStudy.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJyBoZWlnaHQ9JzEwMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMTAwJyBoZWlnaHQ9JzEwMCcgcng9JzE2JyBmaWxsPScjRjRGNkZCJy8+PC9zdmc+"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-midnight">{caseStudy.title}</h3>
                <p className="mt-2 text-sm text-steel">{caseStudy.description}</p>
                <div className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-sky">
                  Delivered
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
