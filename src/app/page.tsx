import Image from "next/image";
import Link from "next/link";

import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Home",
  description:
    "Carlos Franco helps businesses transform technology into profitable, practical digital solutions."
};

export default function HomePage() {
  return (
    <div>
      <section className="section-padding">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">
              Digital Strategy & Implementation
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-midnight sm:text-5xl">
              {siteConfig.heroStatement}
            </h1>
            <p className="text-lg text-steel">{siteConfig.heroSubtitle}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-midnight px-6 py-3 text-sm font-semibold text-white transition hover:bg-ocean"
              >
                Let’s Talk About Your Project
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-midnight px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-midnight hover:text-white"
              >
                View Services
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-steel">
              <div>
                <p className="text-xs uppercase tracking-[0.2em]">Location</p>
                <p className="font-medium text-midnight">Los Angeles, CA</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em]">Primary Focus</p>
                <p className="font-medium text-midnight">Automation & Practical AI</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em]">Availability</p>
                <p className="font-medium text-midnight">Selective Projects</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="gradient-border rounded-3xl p-6">
              <div className="rounded-3xl bg-white p-8 shadow-card">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-steel">
                  Lead Generation
                </p>
                <p className="mt-4 text-2xl font-semibold text-midnight">
                  A clear, measurable path from strategy to results.
                </p>
                <p className="mt-4 text-sm text-steel">
                  From digital systems to automation, every engagement is built to support revenue growth and efficiency.
                </p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky/10 text-sky">
                      ✓
                    </span>
                    <p className="text-sm text-steel">Custom, business-ready solutions</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky/10 text-sky">
                      ✓
                    </span>
                    <p className="text-sm text-steel">Practical AI implementations</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky/10 text-sky">
                      ✓
                    </span>
                    <p className="text-sm text-steel">Guided support after launch</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -left-8 hidden h-24 w-24 rounded-3xl bg-sky/20 blur-2xl sm:block" />
            <div className="absolute -top-8 -right-6 hidden h-20 w-20 rounded-full bg-ocean/20 blur-2xl sm:block" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeading
            title="Services designed for practical impact"
            subtitle="Each engagement is tailored to your business goals, ensuring technology delivers tangible value."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {siteConfig.services.map((service) => (
              <div key={service.title} className="card">
                <h3 className="text-xl font-semibold text-midnight">{service.title}</h3>
                <p className="mt-3 text-sm text-steel">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <SectionHeading
              title="A process built on clarity"
              subtitle="A four-step framework keeps every project focused, transparent, and profitable."
            />
            <Link
              href="/how-i-work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky"
            >
              See the full process
              <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {siteConfig.process.map((step, index) => (
              <div key={step.title} className="card">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-midnight">{step.title}</h3>
                <p className="mt-2 text-sm text-steel">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeading
            title="Case studies"
            subtitle="Realistic examples of how digital systems can make operations faster, smarter, and more profitable."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {siteConfig.caseStudies.map((caseStudy) => (
              <article key={caseStudy.title} className="card">
                <div className="relative h-40 w-full overflow-hidden rounded-2xl">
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
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeading
            title="Client feedback"
            subtitle="Results-driven collaborations built on trust, transparency, and long-term value."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {siteConfig.testimonials.map((testimonial) => (
              <div key={testimonial.name} className="card">
                <p className="text-sm text-steel">“{testimonial.quote}”</p>
                <p className="mt-4 text-sm font-semibold text-midnight">{testimonial.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-sky">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeading
            title="Frequently asked questions"
            subtitle="Clear answers to help you plan your next digital initiative."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {siteConfig.faqs.map((faq) => (
              <div key={faq.question} className="card">
                <h3 className="text-base font-semibold text-midnight">{faq.question}</h3>
                <p className="mt-3 text-sm text-steel">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto grid w-full max-w-6xl gap-8 rounded-3xl bg-midnight px-10 py-12 text-white lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold">Ready to build something valuable?</h2>
            <p className="text-sm text-white/80">
              Share your goals and I will outline the most practical path forward, including the right mix of digital
              tools, automation, and AI.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-sand"
            >
              Schedule a call
            </Link>
            <Link
              href="/portfolio"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-midnight"
            >
              View portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
