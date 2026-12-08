import { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';

import { LoginSheet } from '@/features/auth/components/login-sheet';
import { WelcomeView } from '@/features/welcome/components/welcome-view';
import { useLanguage } from '@/hooks/use-language';

const SHEET_CLOSE_HANDOFF_MS = 220;

export default function WelcomeScreen() {
  const { language, setLanguage } = useLanguage();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleSignInSuccess = () => {
    setIsLoginOpen(false);
    navTimerRef.current = setTimeout(() => {
      router.replace('/(app)/(tabs)/(home)');
    }, SHEET_CLOSE_HANDOFF_MS);
  };

  // Keep LoginSheet mounted & open underneath so returning from Register is instant
  const handleCreateAccount = () => {
    router.push('/(auth)/register');
  };

  return (
    <>
      <WelcomeView
        language={language}
        onChangeLanguage={setLanguage}
        onContinue={() => setIsLoginOpen(true)}
      />

      <LoginSheet
        visible={isLoginOpen}
        language={language}
        onClose={() => setIsLoginOpen(false)}
        onSubmit={handleSignInSuccess}
        onGoogleSignIn={handleSignInSuccess}
        onCreateAccount={handleCreateAccount}
      />
    </>
  );
}
