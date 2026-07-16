import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";

export const metadata: Metadata = {
  title: "XERZ | Premium Streetwear",
  description: "Premium garments built for culture and identity. Not for everyone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartDrawer />
        <SearchModal />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
