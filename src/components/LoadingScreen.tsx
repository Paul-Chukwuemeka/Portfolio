'use client';

import { useEffect, useState } from 'react';

const EXIT_DURATION_MS = 360;
const MINIMUM_DISPLAY_MS = 720;

export default function LoadingScreen() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = reduceMotion ? 0 : MINIMUM_DISPLAY_MS;
    let exit: number | undefined;
    const hide = window.setTimeout(() => {
      setIsLeaving(true);
      exit = window.setTimeout(() => setIsVisible(false), reduceMotion ? 0 : EXIT_DURATION_MS);
    }, delay);

    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(exit);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`loading-screen${isLeaving ? ' loading-screen--leaving' : ''}`} role="status">
      <div className="loading-screen__content">
        <div className="loading-screen__name-wrap">
          <p className="loading-screen__name">Paul Chukwuemeka</p>
          <span className="loading-screen__veil" aria-hidden="true" />
          <span className="loading-screen__line" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
