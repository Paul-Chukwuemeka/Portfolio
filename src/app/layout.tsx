import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import LoadingScreen from '../components/LoadingScreen';
import './globals.css';

export const metadata: Metadata = {
  title: 'Paul Chukwuemeka · Mobile and web engineer',
  description:
    'Portfolio of Paul Chukwuemeka, a mobile and web engineer in Lagos. Flutter, React Native, Next.js and TypeScript work, with live products and source.',
  openGraph: {
    title: 'Paul Chukwuemeka · Mobile and web engineer',
    description:
      'Portfolio of Paul Chukwuemeka, a mobile and web engineer in Lagos. Flutter, React Native, Next.js and TypeScript work, with live products and source.',
  },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LoadingScreen />
        <noscript>
          <style>{'.loading-screen { display: none !important; }'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
