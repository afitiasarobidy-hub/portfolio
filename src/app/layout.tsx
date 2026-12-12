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
    default: "FITIA SAROBIDY — Ingénieure en informatique",
    template: "%s | FITIA SAROBIDY",
  },
  description:
    "Ingénieure en informatique diplômée de l'ENI Fianarantsoa et développeuse fullstack. Stage à la CENI Madagascar : module de fiabilisation des listes électorales.",
  keywords: [
    "Ingénieure en informatique",
    "Développeuse Fullstack",
    "React",
    "Next.js",
    "FastAPI",
    "Python",
    "PHP",
    "Power BI",
    "Oracle",
    "CENI Madagascar",
    "ENI Fianarantsoa",
    "Madagascar",
    "Portfolio",
  ],
  authors: [{ name: "Fitia Sarobidy" }],
  creator: "Fitia Sarobidy",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://fitia-sarobidy.vercel.app",
    title: "FITIA SAROBIDY — Ingénieure en informatique",
    description: "Ingénieure en informatique (ENI Fianarantsoa) et développeuse fullstack.",
    siteName: "FITIA SAROBIDY Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "FITIA SAROBIDY — Ingénieure en informatique",
    description: "Ingénieure en informatique (ENI Fianarantsoa) et développeuse fullstack.",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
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