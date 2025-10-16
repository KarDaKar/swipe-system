'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SplashScreen } from '@/ui/splash-screen';
import { useSelector } from 'react-redux';

export default function Home() {
  const router = useRouter();
  const user = useSelector(state => state.profile.user);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const id = window.localStorage.getItem('userID');

      if (!id) {
        if (
          typeof window !== 'undefined' &&
          window.Telegram?.WebApp?.initDataUnsafe
        ) {
          return;
        }
        router.push('/login');

        return;
      }
      if (user.name) {
        router.push('profile');
      }
    }
  }, [user]);

  return <>{isLoading && <SplashScreen />}</>;
}
