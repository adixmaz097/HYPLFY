import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HyprVector — The Vector Database for AI",
  description: "HyprVector is the fully-managed vector database for AI applications — sub-10ms similarity search, hybrid retrieval, and infinite scale across billions of embeddings.",
  icons: { icon: "/images/hyprvector-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="dark-mode"><body>{children}</body></html>;
}
