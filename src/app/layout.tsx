import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZWIK Catalog",
  description:
    "A read-only ecommerce catalog built for customer browsing and Amazon brand verification support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
