import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import CorporateAVModal from "@/components/CorporateAVPlayer";
import FloatingWidgets from "@/components/FloatingWidgets";

export const metadata: Metadata = {
  title: "Spearhead Security Service | PASARA Licensed Security, Facility & Manpower Since 2014",
  description:
    "Spearhead Security Service (Jaysingpur, Kolhapur) — PASARA Act 2007 licensed Armed Guards, Ex-Servicemen, Civilian & Lady Guards, Housekeeping & Industrial Manpower across Kolhapur, Sangli, Pune, Mumbai, Goa & Belagavi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Noto+Sans+Kannada:wght@400;500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased flex min-h-screen flex-col">
        <AppProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <QuoteModal />
          <CorporateAVModal />
          <FloatingWidgets />
        </AppProvider>
      </body>
    </html>
  );
}
