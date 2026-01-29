import Link from "next/link";

import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Services",
  description:
    "Explore Carlos Franco's custom digital solutions, technology consulting, automation, and growth support."
};

export default function ServicesPage() {
  return (
    <div>
      <section className="section-padding">
        <div className="mx-auto w-full max-w-6xl space-y-6">
          <SectionHeading
            title="Services"
            subtitle="Flexible, business-first services designed to deliver useful, profitable technology outcomes."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {siteConfig.services.map((service) => (
              <div key={service.title} className="card">
                <h3 className="text-xl font-semibold text-midnight">{service.title}</h3>
                <p className="mt-3 text-sm text-steel">{service.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-steel">
                  <li>• Business-focused discovery and planning</li>
                  <li>• Clear deliverables and milestone updates</li>
                  <li>• Post-launch optimization support</li>
                </ul>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-white bg-white p-8 shadow-card">
            <h3 className="text-2xl font-semibold text-midnight">Not sure which service fits?</h3>
            <p className="mt-3 text-sm text-steel">
              Start with a quick conversation. I will assess your current tools, identify gaps, and recommend the best
              next step for your business.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-midnight px-6 py-3 text-sm font-semibold text-white transition hover:bg-ocean"
            >
              Let’s talk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
