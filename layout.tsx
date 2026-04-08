import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sameer",
  description:
    "Full-Stack Engineer & UI Craftsperson. Open to new opportunities.",
  openGraph: {
    title: "Sameer",
    description: "Full-Stack Engineer & UI Craftsperson",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
