
import React from 'react';
import type { AppProps } from 'next/app';

// In a real project, we would import global CSS here.
// For this migration, styles are handled in _document.tsx via CDN.

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <React.StrictMode>
      <Component {...pageProps} />
    </React.StrictMode>
  );
}
