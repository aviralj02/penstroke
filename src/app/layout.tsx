import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Schibsted_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Penstroke",
  description: "Draw or type your signature and save it as an SVG that draws itself.",
};

export const viewport: Viewport = { themeColor: "#fcfcfd", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} h-full antialiased`}>
      <body className="bg-paper text-[15px] font-medium font-sans text-ink">{children}</body>
    </html>
  );
}
