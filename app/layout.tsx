import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Smart AI Solutions | AI Development & Automation Services South Africa",
    template: "%s | Smart AI Solutions"
  },
  description: "Transform your business with dedicated AI developers, automation solutions, and business intelligence. Serving Cape Town, Johannesburg, Durban & all of South Africa. 2000% productivity improvements.",
  keywords: ["AI development South Africa", "AI developer rental", "AI automation", "machine learning", "Cape Town AI", "Johannesburg AI"],
  authors: [{ name: "Smart AI Solutions" }],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "Smart AI Solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
