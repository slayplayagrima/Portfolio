import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import Grain from "@/components/Grain";

export const metadata: Metadata = {
  title: "Agrima Gusain",
  description: "Full-stack, AI and quant developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Grain />
      </body>
    </html>
  );
}
