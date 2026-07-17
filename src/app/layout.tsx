import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";

const CartDrawer = dynamic(() => import("@/components/CartDrawer"), { ssr: false });
const SearchModal = dynamic(() => import("@/components/SearchModal"), { ssr: false });

export const metadata: Metadata = {
  title: "Kwata Music | Premium Streetwear",
  description: "Premium garments built for culture and identity.for everyone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <CartDrawer />
          <SearchModal />
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
