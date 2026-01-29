import Image from "next/image";

import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "About",
  description:
    "Learn about Carlos Franco and his practical approach to digital solutions, automation, and AI."
};

export default function AboutPage() {
  return (
    <div>
      <section className="section-padding">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative h-[360px] overflow-hidden rounded-3xl bg-white shadow-card">
            <Image
              src="/images/portrait-placeholder.svg"
              alt="Carlos Franco portrait placeholder"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJyBoZWlnaHQ9JzEwMCcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJz48cmVjdCB3aWR0aD0nMTAwJyBoZWlnaHQ9JzEwMCcgcng9JzE2JyBmaWxsPScjRjRGNkZCJy8+PC9zdmc+"
            />
          </div>
          <div className="space-y-6">
            <SectionHeading
              title="About Carlos"
              subtitle="A practical, business-first approach to technology, automation, and growth."
            />
            <p className="text-sm text-steel">
              I partner with business leaders who want technology to deliver measurable improvements. My work combines
              strategic guidance with hands-on execution, ensuring every system, automation, and AI solution directly
              supports operations, revenue, or client experience.
            </p>
            <p className="text-sm text-steel">
              With a focus on clarity and usability, I help teams move from fragmented tools to integrated, reliable
              systems. The goal is always the same: make technology a practical and profitable asset.
            </p>
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">Contact</p>
              <p className="mt-3 text-sm text-steel">{siteConfig.phone}</p>
              <p className="text-sm text-steel">{siteConfig.email}</p>
              <p className="text-sm text-steel">{siteConfig.domain}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
