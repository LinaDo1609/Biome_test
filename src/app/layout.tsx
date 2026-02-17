import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HelloBiome",
  description: "HelloBiome is a microbiome testing platform that merges state-of-the-art next-generation sequencing with our patent-pending AI-powered technology enabling breakthrough personalization, innovation, and claims"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
