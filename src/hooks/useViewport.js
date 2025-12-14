import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for viewport-aware dimension tracking
 * Uses ResizeObserver for efficient viewport dimension tracking
 */
export function useViewport() {
  const [viewport, setViewport] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
  });

  const resizeObserverRef = useRef(null);

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Initial update
    updateViewport();

    // Use ResizeObserver for efficient tracking
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserverRef.current = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width, height } = entry.contentRect;
          setViewport({ width, height });
        }
      });

      resizeObserverRef.current.observe(document.documentElement);
    } else {
      // Fallback to window resize event
      window.addEventListener('resize', updateViewport);
    }

    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      } else {
        window.removeEventListener('resize', updateViewport);
      }
    };
  }, []);

  return viewport;
}

/**
 * Get breakpoint based on viewport width
 */
export function getBreakpoint(width) {
  if (width >= 3840) return '6xl'; // 8K
  if (width >= 2560) return '5xl'; // 4K
  if (width >= 2560) return '4xl'; // Ultra-wide
  if (width >= 2048) return '3xl'; // QHD
  if (width >= 1920) return '2xl'; // Full HD
  return 'xl'; // Default
}

