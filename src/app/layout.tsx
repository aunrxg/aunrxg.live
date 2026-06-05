import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import NoiseOverlay from "@/components/NoiseOverlay";
import PageTransition from "@/components/PageTransition";
import { ThemeProvider } from "@/components/ThemeProvider";
import NavbarWrapper from "@/components/NavbarWrapper";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Anurag Poddar | Full Stack Developer & AI Engineer",
    template: "%s | Anurag Poddar"
  },
  description: "I am a Full Stack Developer and AI Engineer obsessed with building elegant, highly performant software. My work spans across modern web architectures, crafting scalable backend systems, and experimenting with artificial intelligence to push the boundaries of digital products. When I'm not writing code, I enjoy exploring open-source tools and refining minimal design aesthetics.",
  generator: "Next.js",
  applicationName: "Anurag Poddar Full Stack Developer",
  referrer: "origin-when-cross-origin",
  authors: [{ name: "Anurag Poddar" }],
  creator: "Anurag Poddar",
  publisher: "Anurag Poddar",
  metadataBase: new URL("https://aunrxg.live"),
  verification: {
    google: "Q95YJ9u8xT61F80X4v6i6U44x3f08D8sWk2j9G47L6",
  },
  keywords: ["Anurag Poddar", "aunrxg", "Full Stack Developer", "AI Engineer"],
  openGraph: {
    title: "Anurag Poddar | Full Stack Developer & AI Engineer",
    description: "I am a Full Stack Developer and AI Engineer obsessed with building elegant, highly performant software. My work spans across modern web architectures, crafting scalable backend systems, and experimenting with artificial intelligence to push the boundaries of digital products. When I'm not writing code, I enjoy exploring open-source tools and refining minimal design aesthetics.",
    images: "/og-image.png",
    type: "website",
    locale: "en_US",
    url: "https://aunrxg.live",
    siteName: "Anurag Poddar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anurag Poddar | Full Stack Developer & AI Engineer",
    description: "I am a Full Stack Developer and AI Engineer obsessed with building elegant, highly performant software. My work spans across modern web architectures, crafting scalable backend systems, and experimenting with artificial intelligence to push the boundaries of digital products. When I'm not writing code, I enjoy exploring open-source tools and refining minimal design aesthetics.",
    images: "/og-image.png",
    creator: "@aunrxg",
  },
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col relative transition-colors duration-300">
        <Analytics />
        <ThemeProvider>
          <NoiseOverlay />
          <NavbarWrapper />
          <SmoothScroll>
            <PageTransition>
              {children}
            </PageTransition>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
