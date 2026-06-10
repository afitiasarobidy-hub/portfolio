import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { SmoothScrollProvider } from "@/components/shared/smooth-scroll-provider";
import { I18nProvider } from "@/i18n/context";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FITIA SAROBIDY — Developpeuse Fullstack & Master 2 Informatique",
    template: "%s | FITIA SAROBIDY",
  },
  description:
    "Developpeuse fullstack passionnee par le developpement web et la conception logicielle. Master 2 Informatique a l'ENI Fianarantsoa.",
  keywords: [
    "Developpeuse Fullstack",
    "React",
    "Next.js",
    "FastAPI",
    "Python",
    "PHP",
    "Power BI",
    "ENI Fianarantsoa",
    "Madagascar",
    "Portfolio",
  ],
  authors: [{ name: "Fitia Sarobidy" }],
  creator: "Fitia Sarobidy",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://sarobidy.dev",
    title: "FITIA SAROBIDY — Developpeuse Fullstack",
    description: "Developpeuse fullstack, Master 2 Informatique ENI Fianarantsoa.",
    siteName: "FITIA SAROBIDY Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "FITIA SAROBIDY — Developpeuse Fullstack",
    creator: "@fitiasarobidy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <I18nProvider>
              <Navbar />
              {children}
            </I18nProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}