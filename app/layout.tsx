import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig } from "@/data/site";
import "./globals.css";

const title = "Shubham Das - UX Auditor & Product Tester for AI and SaaS Startups";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s | Shubham Das"
  },
  description: siteConfig.description,
  applicationName: "ShubhamDas.com",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "ShubhamDas.com",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description
  },
  icons: {
    icon: "/icon.svg"
  }
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  jobTitle: siteConfig.role,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN"
  }
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Shubham Das UX Audits",
  url: siteConfig.url,
  email: siteConfig.email,
  areaServed: "Worldwide",
  paymentAccepted: siteConfig.paymentMethod,
  description: siteConfig.description
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink font-sans text-slate-100 antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      </body>
    </html>
  );
}
