import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ToDoアプリ",
  description: "シンプルなToDoアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full bg-gradient-to-br from-slate-100 to-slate-200">
        {children}
      </body>
    </html>
  );
}
