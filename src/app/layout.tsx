import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import dynamic from "next/dynamic";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";

const CartDrawer = dynamic(() => import("@/components/CartDrawer"), { ssr: false });
const SearchModal = dynamic(() => import("@/components/SearchModal"), { ssr: false });

export const metadata: Metadata = {
  title: 'Kwata Pikin | Premium Streetwear & Fashion - Cameroon',
  description: 'Shop Kwata Pikin premium streetwear collection. Premium garments built for culture and identity. Hoodies, t-shirts, and caps available in Cameroon and worldwide.',
  keywords: ['streetwear', 'premium fashion', 'Kwata Pikin', 'hoodies', 't-shirts', 'caps', 'Cameroon fashion', 'African streetwear', 'urban wear'],
  icons:{
    icon: './images/logo.jpeg',
  },
  openGraph: {
    title: 'Kwata Pikin | Premium Streetwear',
    description: 'Premium garments built for culture and identity. Shop the latest streetwear drops.',
    type: 'website',
    locale: 'en_CM',
  },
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
          <Analytics />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
