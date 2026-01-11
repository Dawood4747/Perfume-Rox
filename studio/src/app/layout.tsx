import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/hooks/use-cart';

export const metadata: Metadata = {
  title: 'Perfume Rox | Signature Scents & Artificial Intelligence',
  description: 'Embrace Your Essence. Discover Exquisite Fragrances That Define You. Use our AI Finder to find your perfect scent.',
  keywords: ['perfume', 'fragrance', 'scent', 'luxury', 'AI fragrance finder', 'signature scent'],
  authors: [{ name: 'Perfume Rox Team' }],
  openGraph: {
    title: 'Perfume Rox | Signature Scents',
    description: 'Embrace Your Essence. Discover Exquisite Fragrances That Define You.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <CartProvider>
          {children}
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
