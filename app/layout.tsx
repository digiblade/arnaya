import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aranyagurukulam.org"),
  title: "Aranya Gurukulam Foundation | Education, Health & Rural Development",
  description:
    "Aranya Gurukulam Foundation is a grassroots NGO advancing education, health, women livelihoods, and sustainable development across rural communities.",
  keywords: [
    "Aranya Gurukulam Foundation",
    "NGO",
    "rural education",
    "community health",
    "women empowerment",
    "donate",
  ],
  openGraph: {
    title: "Aranya Gurukulam Foundation",
    description:
      "Supporting children, families, and villages through trusted grassroots programs.",
    type: "website",
    images: [
      {
        url: "/images/hero-ngo.svg",
        width: 1600,
        height: 900,
        alt: "Aranya Gurukulam Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aranya Gurukulam Foundation",
    description:
      "Nurturing children and strengthening rural communities through measurable impact.",
    images: ["/images/hero-ngo.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-transparent font-sans text-slate-900 antialiased">{children}</body>
    </html>
  );
}
