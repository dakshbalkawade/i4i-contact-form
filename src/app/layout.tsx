import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contact Portal | I4I Assignment",
  description: "A server-validated contact form backed by Supabase."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
