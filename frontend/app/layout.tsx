import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Handler AI",
  description: "AI logistics operations platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
