import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for IntersectionObserver-based visibility tracking
 * Used for lazy loading and prefetching
 */
export function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      {
        rootMargin: options.rootMargin || '100px',
        threshold: options.threshold || 0,
        ...options,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [options.rootMargin, options.threshold, hasIntersected]);

  return [elementRef, isIntersecting, hasIntersected];
}

