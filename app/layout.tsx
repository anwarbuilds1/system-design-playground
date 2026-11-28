import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "@/components/nav-bar";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "CloudForge Academy — DevOps, Cloud & Platform Engineering from Zero",
  description:
    "Learn DevOps, Cloud, and Platform Engineering visually from absolute zero—starting from electricity, ocean cables, and OSI layers to Linux, Docker, Kubernetes, and Platform Engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <NavBar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
