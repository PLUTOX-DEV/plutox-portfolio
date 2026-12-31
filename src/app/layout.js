import './globals.css';
import { Orbitron } from 'next/font/google';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-orbitron',
});

export const metadata = {
  title: 'Plutox — Web App Developer | Full-Stack, Web3 & AI',
  description: 'Portfolio and proof of work by Plutox (Okeniyi Hakeem), a web app developer building products across full-stack engineering, Web3 and AI.',
  metadataBase: new URL('https://plutox-portfolio.vercel.app'),
  openGraph: {
    title: 'Plutox — Building digital experiences',
    description: 'Selected products, proof of work and experiments across full-stack, Web3 and AI.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plutox — Web App Developer',
    description: 'Full-stack, Web3 and AI builder. Explore my proof of work.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${orbitron.variable}`}>
      <body>{children}</body>
    </html>
  );
}
