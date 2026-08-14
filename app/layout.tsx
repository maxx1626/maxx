import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Background } from "@/components/Background";
import { PERSONAL_INFO } from "@/lib/constants";

export const viewport: Viewport = {
  themeColor: "#0B1120",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mathivanan | AI & Machine Learning Engineering Student",
  description:
    "Portfolio of Mathivanan, a first-year Artificial Intelligence & Machine Learning engineering student at SRM University, Ramapuram, Chennai, exploring AI, machine learning, software development, and emerging technologies.",
  keywords: [
    "Mathivanan",
    "Mathivanan AI",
    "AI Engineering Student",
    "SRM University Ramapuram",
    "Machine Learning Explorer",
    "Python Developer",
    "Chennai AI Student",
    "Artificial Intelligence B.Tech",
    "Student Portfolio",
  ],
  authors: [{ name: "Mathivanan", url: "https://mathivanan.dev" }],
  creator: "Mathivanan",
  publisher: "Mathivanan",
  metadataBase: new URL("https://mathivanan.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mathivanan.dev",
    title: "Mathivanan | AI & Machine Learning Engineering Student",
    description:
      "First-year AI & ML Engineering Student at SRM University Ramapuram, Chennai. Exploring AI, ML, software development, and building tomorrow's systems.",
    siteName: "Mathivanan AI Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mathivanan | AI & ML Engineering Student",
    description:
      "First-year AI & ML Engineering Student at SRM University Ramapuram, Chennai. Exploring AI, ML, and software development.",
    creator: "@mathivanan_ai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_INFO.name,
    jobTitle: PERSONAL_INFO.title,
    affiliation: {
      "@type": "EducationalOrganization",
      name: PERSONAL_INFO.university,
      location: PERSONAL_INFO.location,
    },
    url: "https://mathivanan.dev",
    description: PERSONAL_INFO.bio,
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Python Programming",
      "Software Development",
      "Neural Networks",
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-cyan-500/30 selection:text-white relative min-h-screen">
        {/* Dynamic AI Background Canvas & Glow */}
        <Background />

        {/* Sticky Glass Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="relative z-10">{children}</main>

        {/* Minimalist Footer */}
        <Footer />
      </body>
    </html>
  );
}
