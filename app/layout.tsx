import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://alliedinstitute.in'),
  title: {
    default: 'Allied Institute | Coaching Classes in Ahmedabad',
    template: '%s | Allied Institute',
  },
  description:
    "Allied Institute is Ahmedabad's trusted coaching institute for Class 6 to 12, Science and Commerce. Book a free demo class and start your admission enquiry today.",
  keywords: [
    'Allied Institute',
    'coaching classes Ahmedabad',
    'Class 6 to 12 coaching',
    'Science coaching Ahmedabad',
    'Commerce coaching Ahmedabad',
    'Ghodasar coaching',
    'Vatva coaching',
  ],
  authors: [{ name: 'Allied Institute' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Allied Institute | Building Futures Since 2001',
    description:
      "Ahmedabad's trusted coaching institute for Class 6 to 12, Science and Commerce. Premium academic guidance with personal attention.",
    url: '/',
    siteName: 'Allied Institute',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/allied-logo-full.png',
        width: 1200,
        height: 630,
        alt: 'Allied Institute logo - Building Futures Since 2001',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Allied Institute | Coaching Classes in Ahmedabad',
    description:
      "Book a free demo class for Class 6 to 12, Science and Commerce coaching at Allied Institute.",
    images: ['/allied-logo-full.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} bg-background font-sans text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
