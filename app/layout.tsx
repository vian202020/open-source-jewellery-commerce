import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Lavender | Jewellery",
  description: "Thoughtfully selected jewellery for everyday elegance.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
