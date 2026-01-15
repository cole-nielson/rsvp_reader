import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RSVP Speed Reader",
  description: "A modern speed reading application using Rapid Serial Visual Presentation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
