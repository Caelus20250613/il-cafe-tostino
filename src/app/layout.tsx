import type { Metadata } from 'next';
import { Inter, Zen_Old_Mincho } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import CartSidebar from '@/components/cart/CartSidebar';
import Toast from '@/components/ui/Toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const zenOldMincho = Zen_Old_Mincho({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-heading',
});

export const metadata: Metadata = {
  title: 'トスティーノ焙煎珈琲豆専門 - 厳選コーヒー豆のオンライン販売',
  description: '地域密着型カフェの厳選コーヒー豆をオンライン販売。高品質な豆を農園から直送します。',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body
        className={`${inter.variable} ${zenOldMincho.variable} font-sans antialiased text-text-primary bg-background-main`}
      >
        <CartProvider>
          <Header />
          {children}
          <Footer />
          <CartSidebar />
          <Toast />
        </CartProvider>
      </body>
    </html>
  );
}
