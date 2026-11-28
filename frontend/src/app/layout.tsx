
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DHYSEM",
  description: "The official DHYSEM beauty store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}