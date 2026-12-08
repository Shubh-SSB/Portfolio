import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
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

const unbounded = Unbounded({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Shubham Bhatnagar | Engineering Archive & Portfolio",
  description:
    "Horizontal editorial portfolio of Shubham Bhatnagar — Software Engineer & UI Architect crafting high-fidelity fullstack applications and interactive digital spaces.",
  keywords: [
    "Shubham Bhatnagar",
    "Software Engineer",
    "Fullstack Developer",
    "Portfolio",
    "VYRA",
    "Next.js",
    "React",
    "TypeScript",
  ],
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
      className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="h-full overflow-hidden bg-background text-foreground transition-colors duration-500">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
