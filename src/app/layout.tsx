import type { ReactNode } from "react";
import { Inter, Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { constructMetadata } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CrispLiveChat } from "@/components/chat/CrispLiveChat";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
  variable: "--font-display",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-editorial",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono-code",
});

export const metadata = constructMetadata({
  title: "RankStack | Enterprise Web App Dev, Technical SEO, GEO & AEO Agency",
  description:
    "RankStack engineers custom Next.js SaaS applications, headless e-commerce platforms, Technical SEO, Generative Engine Optimization (GEO), AEO, and conversion copywriting to win Google & AI search.",
  path: "/",
});

const COLOR_SCHEME_INIT_SCRIPT = `try{var s=localStorage.getItem("color-scheme");var m=document.querySelector('meta[name="color-scheme"]');if(m&&(s==="light"||s==="dark")){m.content=s;}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }} />
      </head>
      <body className="font-[family-name:var(--font-inter),system-ui,sans-serif] antialiased selection:bg-sky-500/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-[var(--surface-elevated)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[var(--fg)] focus:shadow-xl"
        >
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
        <CrispLiveChat websiteId={process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID} />
      </body>
    </html>
  );
}
