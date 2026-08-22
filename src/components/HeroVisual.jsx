'use client';

import { useEffect, useRef } from 'react';

export default function HeroVisual() {
  const videoRef = useRef(null);

  useEffect(() => {
    // Some browsers still need an explicit play() call on mount even with
    // the autoplay attribute set (most reliable once muted + playsInline
    // are also in place).
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <div className="hero__video">
      <video
        ref={videoRef}
        className="hero__video-el"
        src="/videos/hero-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
    </div>
  );
}
