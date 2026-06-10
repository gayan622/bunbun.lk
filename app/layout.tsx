import "./globals.css";
import type { Metadata } from "next";

import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "bunbun.lk",
  description: "Fresh buns, bold flavors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-lt-installed="true" suppressHydrationWarning={true}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}