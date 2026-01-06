import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Asset Manager | AI-Powered Media Library",
  description: "Intelligent asset management with AI-driven semantic search",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
