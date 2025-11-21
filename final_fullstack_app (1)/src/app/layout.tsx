import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medieval Indian Poetry Generator - Create Classical Poetry",
  description: "Generate authentic medieval Indian poetry in Hindi, English, Kannada, and Marathi. Create beautiful classical verses with traditional themes and download your creations.",
  keywords: ["poetry", "medieval", "Indian", "Hindi", "English", "Kannada", "Marathi", "classical poetry", "AI generator", "literature"],
  authors: [{ name: "Medieval Poetry Generator" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Medieval Indian Poetry Generator",
    description: "Create authentic medieval Indian poetry in multiple languages with AI",
    url: "https://chat.z.ai",
    siteName: "Medieval Poetry Generator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medieval Indian Poetry Generator",
    description: "Create authentic medieval Indian poetry in multiple languages",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
