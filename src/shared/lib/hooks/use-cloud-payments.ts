import { useEffect, useState } from 'react';

export const useCloudPayments = () => {
  const [cpReady, setCpReady] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://checkout.cloudpayments.ru/checkout.js';
      script.async = true;
      script.onload = () => setCpReady(true);
      document.body.appendChild(script);
    } else {
      setCpReady(true);
    }
  }, []);

  return cpReady;
};
