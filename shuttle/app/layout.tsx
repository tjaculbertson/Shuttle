import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shuttle — Finally know if your tech stack is holding you back.",
  description: "Shuttle builds your living tech stack profile.",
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