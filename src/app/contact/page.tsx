import Link from "next/link";

import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Contact",
  description:
    "Contact Carlos Franco to discuss digital solutions, automation, or AI projects for your business."
};

export default function ContactPage() {
  return (
    <div>
      <section className="section-padding">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <SectionHeading
              title="Let’s connect"
              subtitle="Share a few details about your project and I will respond with clear next steps."
            />
            <div className="space-y-4 text-sm text-steel">
              <p>
                Prefer direct contact? Reach me via phone, email, or WhatsApp and I will respond within one business day.
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-midnight">{siteConfig.phone}</p>
                <p>{siteConfig.email}</p>
                <p>{siteConfig.domain}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={siteConfig.whatsapp}
                  className="rounded-full border border-midnight px-4 py-2 text-sm font-semibold text-midnight transition hover:bg-midnight hover:text-white"
                >
                  WhatsApp
                </Link>
                <Link
                  href={`mailto:${siteConfig.email}`}
                  className="rounded-full border border-midnight px-4 py-2 text-sm font-semibold text-midnight transition hover:bg-midnight hover:text-white"
                >
                  Email
                </Link>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
