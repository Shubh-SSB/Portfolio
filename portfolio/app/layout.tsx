import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shubham Bhatnagar | Portfolio",
  description: "A minimal, classy personal portfolio highlighting fullstack applications, interactive UI, and architectural designs.",
  keywords: ["Shubham Bhatnagar", "Software Engineer", "Fullstack Developer", "Portfolio", "VYRA", "Next.js", "React", "TypeScript"],
  authors: [{ name: "Shubham Bhatnagar" }],
  creator: "Shubham Bhatnagar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-500">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
