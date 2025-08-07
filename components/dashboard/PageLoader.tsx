'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Router } from 'next/router';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

const PageLoader = () => {
  const pathname = usePathname();

  useEffect(() => {
    // Customize NProgress configuration
    NProgress.configure({
      minimum: 0.3,
      easing: 'ease',
      speed: 800,
      showSpinner: false,
      trickleSpeed: 200,
    });

    const handleStart = () => {
      NProgress.start();
    };

    const handleStop = () => {
      NProgress.done();
    };

    // Subscribe to router events using next/router's Router
    Router.events.on('routeChangeStart', handleStart);
    Router.events.on('routeChangeComplete', handleStop);
    Router.events.on('routeChangeError', handleStop);

    return () => {
      Router.events.off('routeChangeStart', handleStart);
      Router.events.off('routeChangeComplete', handleStop);
      Router.events.off('routeChangeError', handleStop);
    };
  }, [pathname]);

  return null;
};

export default PageLoader;