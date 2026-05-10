import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brand AI — Create at the speed of your brand",
  description: "AI-powered visual content generation and brand automation platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
