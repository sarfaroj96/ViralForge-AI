import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ViralForge AI — Discover Trends. Create Viral Content. Grow Faster.",
  description:
    "Discover viral content ideas, analyze competitors, generate AI video prompts, and create platform-ready captions and hashtags with ViralForge AI.",
  keywords: ["AI video prompts", "viral content", "caption generator", "hashtag research", "competitor analysis", "creator tools"],
  openGraph: {
    title: "ViralForge AI",
    description: "Stop Guessing. Start Creating Content That Performs.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
