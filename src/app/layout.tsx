import { SectionNav } from "@/components/section-nav";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";

// Body text
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

// Navigation links and small labels
const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

// Headings (variable font, so any weight works)
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  applicationName: DATA.name,
  appleWebApp: { title: DATA.name },
  description: `${DATA.name}: ${DATA.description} ${DATA.badge}.`,
  authors: [{ name: DATA.name, url: DATA.url }],
  alternates: {
    canonical: "/",
  },
  // Link previews (WhatsApp, LinkedIn, Google) use the profile photo: Google
  // advises against preview images that are mostly text.
  openGraph: {
    title: DATA.name,
    description: `${DATA.description} ${DATA.badge}.`,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: DATA.avatarUrl,
        width: 900,
        height: 900,
        alt: DATA.name,
      },
    ],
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
  twitter: {
    title: DATA.name,
    description: `${DATA.description} ${DATA.badge}.`,
    card: "summary",
    images: [DATA.avatarUrl],
  },
  // Proves to Google Search Console that this site belongs to Cherish.
  verification: {
    google: "aPs8EAi0iiJBY4tLGcWJGLT44vxaaRJexOfD5Fgh494",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          dmSans.variable,
          dmMono.variable,
          fraunces.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <TooltipProvider delayDuration={0}>
            <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={2}
                gridGap={2}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <SectionNav />
            <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-10 sm:pt-32">
              {children}
              <SiteFooter />
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
