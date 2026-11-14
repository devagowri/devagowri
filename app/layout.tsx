import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devagowri Ocean View | Service Villa in Varkala",
  description: "A private service villa in Varkala, Kerala, made for slower mornings, salty air and time well spent.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
