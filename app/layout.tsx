import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "./site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.role}`,
  description: "Portfolio of Geddada Siva Syam Kumar, an aspiring AI Engineer building practical AI applications.",
  keywords: ["AI Engineer", "Python", "LLM", "RAG", "Machine Learning", "FastAPI"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
