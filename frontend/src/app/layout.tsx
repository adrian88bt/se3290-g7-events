import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import type { Metadata } from 'next';
import { Merriweather } from 'next/font/google';
import type { ReactNode } from 'react';

import { PrototypeBanner, SiteFooter, SiteHeader } from '@/components/SiteChrome';

import Providers from './providers';

const serif = Merriweather({ subsets: ['latin'], weight: ['700'], variable: '--font-serif', display: 'swap' });

export const metadata: Metadata = {
  title: 'Best Community Service',
  description: 'Community events, rooms, and organizations at the Best Community Service center (functional prototype).',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={serif.variable}>
      <body>
        <AppRouterCacheProvider>
          <Providers>
            <PrototypeBanner />
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
