import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shitanshu-portfolio.vercel.app"),
  title: {
    default: "Shitanshu Chaurasiya — AI Systems & Full-Stack Engineer",
    template: "%s | Shitanshu Chaurasiya",
  },
  description:
    "Portfolio of Shitanshu Chaurasiya (@24f2006167), BS Data Science at IIT Madras. Production NLP models, Hybrid RRF search, and full-stack AI systems.",
  authors: [{ name: "Shitanshu Chaurasiya", url: "https://github.com/24f2006167" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shitanshu-portfolio.vercel.app",
    title: "Shitanshu Chaurasiya — AI Systems & Full-Stack Engineer",
    description:
      "BS Data Science at IIT Madras — production NLP models, hybrid RRF search engines, and 3D web platforms.",
    siteName: "Shitanshu Chaurasiya",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased selection:bg-[var(--gold)] selection:text-[#060913]">
        {children}
      </body>
    </html>
  );
}
