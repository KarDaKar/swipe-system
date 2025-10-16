import { useEffect, useState } from 'react';
import { differenceInSeconds, fromUnixTime } from 'date-fns';

export const useCountdown = (unixExpiresAt?: number) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!unixExpiresAt) return;

    const target = fromUnixTime(unixExpiresAt);

    const tick = () => {
      const now = new Date();
      const diff = differenceInSeconds(target, now);
      setTimeLeft(Math.max(diff, 0));
    };

    tick();
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [unixExpiresAt]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return {
    hours,
    minutes,
    seconds,
    raw: timeLeft,
  };
};
