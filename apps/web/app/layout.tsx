import "@haiven/design-tokens/css";
import "./globals.css";
import type { Metadata } from "next";
import { Abel } from "next/font/google";

const abel = Abel({ subsets: ["latin"], variable: "--font-abel", weight: "400" });

export const metadata: Metadata = {
  title: "heard · Guest feedback your team can act on",
  description:
    "Collect private restaurant feedback, recover unhappy guests, and turn every response into operational insight.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={abel.variable} lang="en" data-haiven-product="heard">
      <body>{children}</body>
    </html>
  );
}
