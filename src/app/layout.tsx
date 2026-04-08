import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BookProvider } from "@/context/BookContext";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Reading Log",
  description: "Track your reading journey with vibes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-800">
        <BookProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </BookProvider>
      </body>
    </html>
  );
}
