
import React, { useState, useEffect } from 'react';
import App from '../App';

// Wrapper to ensure App runs only on client if needed, though App is mostly compatible.
// We disable SSR for the main App component to avoid window hydration mismatches 
// if any exist in the legacy code (e.g. Launcher or specific browser APIs used at top level).
import dynamic from 'next/dynamic';

const AppClient = dynamic(() => import('../App'), { ssr: false });

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return <AppClient />;
}
