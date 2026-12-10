import { useEffect, useState } from 'react';

export const VISITOR_COUNT_EVENT = 'pong:visitor-count';

export const useVisitorCount = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;

    const fetchCount = async () => {
      try {
        const res = await fetch('/api/visitors', { cache: 'no-store' });
        const data = await res.json();
        if (!cancelled && typeof data?.count === 'number') {
          setCount(data.count);
        }
      } catch {
        // Ignore transient network errors
      }
    };

    const handleVisitorEvent = (event: Event) => {
      const customEvent = event as CustomEvent<number>;
      if (!cancelled && typeof customEvent.detail === 'number') {
        setCount((prev) => Math.max(prev, customEvent.detail));
      }
    };

    window.addEventListener(VISITOR_COUNT_EVENT, handleVisitorEvent);
    void fetchCount();

    const intervalId = setInterval(fetchCount, 60_000);

    return () => {
      cancelled = true;
      clearInterval(intervalId);
      window.removeEventListener(VISITOR_COUNT_EVENT, handleVisitorEvent);
    };
  }, []);

  return count;
};
