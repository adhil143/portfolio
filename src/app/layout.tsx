import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TerminalProvider } from "@/components/TerminalProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://adhil-portfolio-nu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Adhil | AI/ML Engineer & Full-Stack Software Developer",
    template: "%s | Adhil",
  },
  description:
    "Personal portfolio of Adhil — AI/ML Engineer, Software Developer, and Full-Stack Developer building intelligent systems with Generative AI, RAG, Machine Learning, and modern web architecture.",
  keywords: [
    "Adhil",
    "AI/ML Engineer",
    "Software Developer",
    "Full-Stack Developer",
    "Generative AI",
    "RAG",
    "LangChain",
    "Next.js",
    "Python",
    "Bengaluru",
  ],
  authors: [{ name: "Adhil", url: "https://github.com/adhil143" }],
  creator: "Adhil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Adhil | AI/ML Engineer & Full-Stack Software Developer",
    description:
      "Building Intelligent Systems. Engineering What's Next. Explore Adhil's AI/ML systems, RAG architectures, research, and full-stack software products.",
    siteName: "Adhil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adhil | AI/ML Engineer & Full-Stack Software Developer",
    description:
      "Building Intelligent Systems. Engineering What's Next. Portfolio of Adhil.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#051F20" },
    { media: "(prefers-color-scheme: light)", color: "#DAF1DE" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col selection:bg-[#8EB69B] selection:text-[#051F20]">
        <ThemeProvider>
          <TerminalProvider>{children}</TerminalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
