import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "6dsix Content Machine",
  description: "Upload songs, generate short-form content, plan posts, and track results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-stone-100 text-stone-950 font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
