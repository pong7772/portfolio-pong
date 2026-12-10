import AOS from 'aos';
import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { SessionProvider } from 'next-auth/react';
import { DefaultSeo } from 'next-seo';
import { ThemeProvider } from 'next-themes';
import { useEffect, useRef } from 'react';
import { Toaster } from 'sonner';

import 'tailwindcss/tailwind.css';
import 'aos/dist/aos.css';
import '@/common/styles/globals.css';

import CommandPalette from '@/common/components/elements/CommandPalette';
import Layout from '@/common/components/layouts';
import { CommandPaletteProvider } from '@/common/context/CommandPaletteContext';
import { MusicProvider, useMusic } from '@/common/context/MusicContext';
import { VISITOR_COUNT_EVENT } from '@/common/hooks/useVisitorCount';
import { initFirebase } from '@/common/libs/firebaseClient';
import {
  firaCode,
  jakartaSans,
  onestSans,
  soraSans,
} from '@/common/styles/fonts';

import defaultSEOConfig from '../../next-seo.config';

const ProgressBar = dynamic(
  () => import('src/common/components/elements/ProgressBar'),
  { ssr: false },
);

const WelcomeModal = dynamic(
  () => import('src/common/components/elements/WelcomeModal'),
  { ssr: false },
);

const getOrCreateVisitorId = (): string => {
  if (typeof window === 'undefined') return '';
  const STORAGE_KEY = 'pong_visitor_id';
  try {
    let vid = window.localStorage.getItem(STORAGE_KEY);
    if (!vid) {
      vid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem(STORAGE_KEY, vid);
    }
    return vid;
  } catch {
    return '';
  }
};

const AppContent = ({ Component, pageProps, router }: AppProps) => {
  const { enable, disable } = useMusic();
  const routerInstance = useRouter();
  const lastTrackedRef = useRef<{ path: string; ts: number }>({
    path: '',
    ts: 0,
  });

  // Track real page visits automatically on entry & route transitions (not clicks)
  useEffect(() => {
    const trackVisit = async (rawUrl: string) => {
      const cleanPath = (rawUrl || '/').split('#')[0];
      if (
        cleanPath.startsWith('/api') ||
        cleanPath.startsWith('/dashboard') ||
        cleanPath.startsWith('/_next')
      ) {
        return;
      }

      const now = Date.now();
      if (
        lastTrackedRef.current.path === cleanPath &&
        now - lastTrackedRef.current.ts < 10_000
      ) {
        return;
      }
      lastTrackedRef.current = { path: cleanPath, ts: now };

      try {
        const res = await fetch('/api/visitors/log', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            path: cleanPath,
            referrer: typeof document !== 'undefined' ? document.referrer : '',
            visitorId: getOrCreateVisitorId(),
          }),
        });
        const data = await res.json().catch(() => null);
        if (typeof data?.count === 'number') {
          window.dispatchEvent(
            new CustomEvent(VISITOR_COUNT_EVENT, { detail: data.count }),
          );
        }
      } catch {
        // Ignore non-critical tracking errors
      }
    };

    void trackVisit(routerInstance.asPath);

    routerInstance.events.on('routeChangeComplete', trackVisit);
    return () => {
      routerInstance.events.off('routeChangeComplete', trackVisit);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routerInstance.events]);

  return (
    <>
      <WelcomeModal
        onMusicChoice={(enableMusic) => {
          if (enableMusic) {
            enable();
          } else {
            disable();
          }
        }}
      />
      <Layout>
        <CommandPalette />
        <ProgressBar />
        <Component {...pageProps} router={router} />
      </Layout>
    </>
  );
};

const App = ({
  Component,
  pageProps: { session, ...pageProps },
  router,
}: AppProps) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 50,
    });
    // Initialize Firebase on client only
    initFirebase();
  }, []);

  return (
    <>
      <style jsx global>
        {`
          html {
            --jakartaSans-font: ${jakartaSans.style.fontFamily};
            --soraSans-font: ${soraSans.style.fontFamily};
            --firaCode-font: ${firaCode.style.fontFamily};
            --onestSans-font: ${onestSans.style.fontFamily};
          }
        `}
      </style>
      <DefaultSeo {...defaultSEOConfig} />
      <SessionProvider session={session}>
        <ThemeProvider attribute='class' defaultTheme='light'>
          <CommandPaletteProvider>
            <MusicProvider>
              <Toaster richColors position='top-right' />
              <AppContent
                Component={Component}
                pageProps={pageProps}
                router={router}
              />
            </MusicProvider>
          </CommandPaletteProvider>
        </ThemeProvider>
      </SessionProvider>
    </>
  );
};

export default App;
