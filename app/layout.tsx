import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Grégoire Renaldo - Full Stack Web Developer",
  description: "Développeur Web Full-Stack - Responsive Web app",
  openGraph: {
    type: "website",
    siteName: "Gregoire Renaldo",
    title: "Grégoire Renaldo - Full Stack Web Developer",
    description: "Développeur Web Full-Stack - Responsive Web app",
    images: ["/gregoire_renaldo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="antialiased bg-gray-900 text-white">
        <ThemeProvider>
          <Navbar />
          <main className="w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
