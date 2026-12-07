import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import contentData from "@/content.json";
import type { SiteContent } from "@/types/content";
import "./globals.css";

const content = contentData as SiteContent;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: content.site.title,
  description: content.site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f9fbf9] text-slate-900">
        {children}
      </body>
    </html>
  );
}
