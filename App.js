import React, { useEffect, useState } from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { initAppCheck } from './src/config/appCheck';
import { AlertProvider } from './src/hooks/useAlert';

export default function App() {
  const [appCheckReady, setAppCheckReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    initAppCheck()
      .catch(() => {})
      .finally(() => {
        if (isMounted) setAppCheckReady(true);
      });
    return () => { isMounted = false; };
  }, []);
  if (!appCheckReady) return null;
  return (
    <AlertProvider>
      <AppNavigator />
    </AlertProvider>
  );
}