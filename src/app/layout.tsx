import type { Metadata } from "next";
import "./globals.css";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Digital Solutions & Automation`,
    template: `%s | ${siteConfig.name}`
  },
  description:
    "Digital solutions, automation, and artificial intelligence applied in a practical way for modern businesses.",
  openGraph: {
    title: `${siteConfig.name} | Digital Solutions & Automation`,
    description:
      "Practical technology guidance, automation, and AI implementations that turn tools into business value.",
    url: `https://${siteConfig.domain}`,
    siteName: siteConfig.name,
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-sand">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
