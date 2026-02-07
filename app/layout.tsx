import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Let's Brew Coffee | Premium Cafe experience in Jaipur",
  description: "Experience the best coffee and fast food in Jaipur. Visit our outlets in Jagatpura, Pratap Nagar, and Vaishali Nagar for a cozy vibe and delicious brews.",
  openGraph: {
    title: "Let's Brew Coffee",
    description: "Your favorite neighborhood cafe for coffee, conversations, and cravings.",
    siteName: "Let's Brew Coffee",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
