import "./globals.css";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Loader from "@/components/loader";
import ScrollProgress from "@/components/scroll-progress";
import ActiveSectionContextProvider from "@/context/active-section-context";
import ThemeContextProvider from "@/context/theme-context";
import { Toaster } from "react-hot-toast";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://mohammed--portfolio.vercel.app"),
  title: "Mohammed Lamchiyakh | Full Stack & AI Engineer",
  description:
    "Mohammed Lamchiyakh is a Full Stack & AI engineer in Morocco. He builds web products end to end with NestJS, Next.js, Symfony, Laravel and React, including the AI features.",
  keywords: [
    "Mohammed Lamchiyakh",
    "Full Stack Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "Symfony",
    "Laravel",
    "Node.js",
    "React",
    "Next.js",
    "RAG",
    "Morocco",
  ],
  authors: [{ name: "Mohammed Lamchiyakh" }],
  creator: "Mohammed Lamchiyakh",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Mohammed Lamchiyakh | Full Stack & AI Engineer",
    description:
      "Full Stack & AI engineer in Morocco. I build web products end to end with NestJS, Next.js, Symfony, Laravel and React, including the AI features.",
    siteName: "Mohammed Lamchiyakh",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mohammed Lamchiyakh, Full Stack & AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
    title: "Mohammed Lamchiyakh | Full Stack & AI Engineer",
    description:
      "Full Stack & AI engineer in Morocco. I build web products end to end with NestJS, Next.js, Symfony, Laravel and React, including the AI features.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`!scroll-smooth ${fraunces.variable} ${hanken.variable} ${mono.variable}`}
    >
      <body className="relative bg-paper font-sans text-ink antialiased">
        {/* ambient atmosphere */}
        <div className="field">
          <div className="tile" />
          <div className="glow g1" />
          <div className="glow g2" />
        </div>

        <Loader />
        <ScrollProgress />

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <Header />
            <main className="relative z-[5] flex flex-col items-center">
              {children}
            </main>
            <Footer />
            <Toaster position="top-right" />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
