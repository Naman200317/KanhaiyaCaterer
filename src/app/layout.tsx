import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import WhatsAppButton from "@/components/whatsapp-button";
import FloatingReel from "@/components/floating-reel";
import SeoSchema from "@/components/seo-schema";
import { AuthProvider } from "@/components/auth-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Kanhaiya Caterers | Premium Wedding & Event Catering in Kymore, Katni",
  description: "Experience the royal touch with Kanhaiya Caterers. 20+ years of excellence in wedding, corporate, and event catering in Kymore, District Katni, Madhya Pradesh.",
  keywords: "catering, wedding caterer, Kymore, Katni, Kanhaiya Caterers, event catering, premium catering, MP catering",
  openGraph: {
    title: "Kanhaiya Caterers - Taste That Makes Memories!",
    description: "Premium wedding and event catering company based in Kymore, District Katni, Madhya Pradesh, India.",
    url: "https://kanhaiyacaterers.com",
    siteName: "Kanhaiya Caterers",
    images: [
      {
        url: "/wedding_setup.jpg.jpeg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <AuthProvider>
          <SeoSchema />
          <Navbar />
          <main className="flex-grow pt-20">
            {children}
          </main>
          <Footer />
          <Toaster position="top-center" />
          <WhatsAppButton />
          <FloatingReel />
        </AuthProvider>
      </body>
    </html>
  );
}
