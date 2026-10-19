import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Devang Sharma — Full Stack Developer",
  description:
    "Full Stack Developer building production Spring Boot, React, and enterprise AI / RAG platforms.",
  applicationName: "Devang Sharma",
  authors: [{ name: "Devang Sharma" }],
  keywords: [
    "Full Stack Developer",
    "Spring Boot",
    "React",
    "Next.js",
    "RAG",
    "Devang Sharma",
  ],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
  openGraph: {
    title: "Devang Sharma — Full Stack Developer",
    description:
      "Production full-stack systems and enterprise AI platforms — Spring Boot, React, Next.js, RAG.",
    type: "website",
    siteName: "Devang Sharma",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devang Sharma — Full Stack Developer",
    description:
      "Production full-stack systems and enterprise AI platforms — Spring Boot, React, Next.js, RAG.",
  },
  other: {
    "theme-color": "#1a1c1e",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-ink">{children}</body>
    </html>
  );
}
