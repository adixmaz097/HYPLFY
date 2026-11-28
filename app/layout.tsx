import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HyprVector — Digital, in a different dimension",
  description: "HyprVector builds thoughtful digital products, websites, and mobile experiences for ambitious brands.",
  icons: { icon: "/images/hyprvector-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
