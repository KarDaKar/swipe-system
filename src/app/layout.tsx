import { ReactNode } from 'react';
import { LayoutProvider } from '@/app/layoutProvider';
import './globals.css';
import Head from 'next/head';

export const metadata = {
  title: 'Душа',
  themeColor: 'initial',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <Head>
        <link rel="icon" type="image/png" sizes="32x32" href="./favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="./favicon.ico" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no viewport-fit=cover"
        />
      </Head>
      <body>
        <LayoutProvider>{children}</LayoutProvider>
      </body>
    </html>
  );
}
