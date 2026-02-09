import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/store/cart-store";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { TopNav } from "@/components/layout/top-nav";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MarketFlow NG",
  description: "Fintech marketplace with escrow and split payouts",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} ${manrope.variable} antialiased`}>
        <ThemeProvider>
          <CartProvider>
            <div className="app-bg min-h-screen">
              <TopNav />
              {children}
            </div>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
