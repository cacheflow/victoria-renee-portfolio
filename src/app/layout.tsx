import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serifDisplay = Cormorant_Garamond({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sansBody = Plus_Jakarta_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Victoria Renee | Writer, Filmmaker, Artivist",
  description: "Official portfolio of Victoria Renee, an award-winning Afrosurrealist writer, filmmaker, artivist, and founder of Victoria Renee Productions and the Creative Cornerstone Collective.",
  keywords: ["Victoria Renee", "Writer", "Filmmaker", "Artivist", "Afrosurrealism", "USC", "Columbia University", "Creative Cornerstone Collective", "Sext Film", "Catharsis Film", "Purity Film", "Erasure Film"],
  authors: [{ name: "Victoria Renee" }],
  openGraph: {
    title: "Victoria Renee | Writer, Filmmaker, Artivist",
    description: "Official portfolio of Victoria Renee, award-winning Afrosurrealist filmmaker, writer, and artivist.",
    url: "https://www.victoriarenee.net",
    siteName: "Victoria Renee",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Victoria Renee | Writer, Filmmaker, Artivist",
    description: "Official portfolio of Victoria Renee, award-winning Afrosurrealist filmmaker, writer, and artivist.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serifDisplay.variable} ${sansBody.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-pitch text-ivory selection:bg-gold selection:text-pitch">
        {children}
      </body>
    </html>
  );
}
