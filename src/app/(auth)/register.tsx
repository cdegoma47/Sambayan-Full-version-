import { useEffect, useRef, useState } from 'react';
import { router } from 'expo-router';

import type { RegisterSubmissionResult } from '@/features/auth/components/register-form';
import {
  RegisterStatusModal,
  type RegistrationModalStatus,
} from '@/features/auth/components/register-status-modal';
import { RegisterView } from '@/features/auth/components/register-view';
import { useLanguage } from '@/hooks/use-language';

const MODAL_CLOSE_HANDOFF_MS = 200;

export default function RegisterScreen() {
  const { language } = useLanguage();
  const [modalStatus, setModalStatus] = useState<RegistrationModalStatus | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleRegistrationSubmit = (result: RegisterSubmissionResult) => {
    // Mock-phase flow: no account is created; shows success or failed modal.
    setModalStatus(result.status);
  };

  // Pops smoothly center-to-right, revealing the already-open LoginSheet instantly
  const handleReturnToLogin = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/');
  };

  const handleContinueAfterSuccess = () => {
    setModalStatus(null);
    navTimerRef.current = setTimeout(() => {
      router.replace('/(app)/(tabs)/(home)');
    }, MODAL_CLOSE_HANDOFF_MS);
  };

  return (
    <>
      <RegisterView
        language={language}
        onBack={handleReturnToLogin}
        onComplete={handleRegistrationSubmit}
      />

      <RegisterStatusModal
        status={modalStatus}
        language={language}
        onContinue={handleContinueAfterSuccess}
        onRetry={() => setModalStatus(null)}
      />
    </>
  );
}
