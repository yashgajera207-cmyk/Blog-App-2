import "./globals.css";
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "BlogSpace",
    template: "%s | BlogSpace",
  },

  description:
    "Professional modern blog platform built with Next.js App Router and TypeScript.",

  keywords: [
    "Next.js",
    "TypeScript",
    "Blog App",
    "Technology",
    "AI",
    "Programming",
    "Web Development",
  ],

  authors: [
    {
      name: "BlogSpace",
    },
  ],

  creator: "BlogSpace",

  openGraph: {
    title: "BlogSpace",
    description:
      "Modern professional blog application using Next.js.",
    url: "https://yourdomain.com",
    siteName: "BlogSpace",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "BlogSpace",
    description:
      "Modern professional blog application using Next.js.",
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
      suppressHydrationWarning
    >
      <body className="bg-zinc-950 text-white antialiased overflow-x-hidden">
        
        {/* BACKGROUND EFFECTS */}
        <div className="fixed inset-0 -z-50">
          
          {/* GRID */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a1a_1px,transparent_1px),linear-gradient(to_bottom,#27272a1a_1px,transparent_1px)] bg-[size:40px_40px]" />

          {/* BLUE GLOW */}
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full" />

          {/* PURPLE GLOW */}
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[140px] rounded-full" />
        </div>

        {/* MAIN LAYOUT */}
        <div className="relative z-10 flex flex-col min-h-screen">
          
          {/* NAVBAR */}
          <Navbar />

          {/* PAGE CONTENT */}
          <main className="flex-1">
            {children}
          </main>

          {/* FOOTER */}
          <Footer />
        </div>
      </body>
    </html>
  );
}