import { useEffect, useRef, useState } from 'react';

export const useThrottle = <T>(value: T, delay = 500): T => {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastExecuted = useRef(Date.now());
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const now = Date.now();
    const elapsedTime = now - lastExecuted.current;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (elapsedTime >= delay) {
      lastExecuted.current = now;
      setThrottledValue(value);
      return;
    }

    timerRef.current = setTimeout(() => {
      lastExecuted.current = Date.now();
      setThrottledValue(value);
      timerRef.current = null;
    }, delay - elapsedTime);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [value, delay]);

  return throttledValue;
};
