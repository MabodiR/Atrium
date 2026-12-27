import type { Metadata } from "next";
import { brand } from "@atrium/design-tokens";
import "./globals.css";
export const metadata: Metadata = {
  title: brand.productName,
  description: brand.tagline,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
