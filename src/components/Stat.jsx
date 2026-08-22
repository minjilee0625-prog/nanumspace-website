'use client';

import { useEffect, useRef, useState } from 'react';

export default function Stat({ to, suffix = '', percent, label }) {
  const wrapperRef = useRef(null);
  const circleRef = useRef(null);
  const startedRef = useRef(false);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;
    const r = parseFloat(circle.getAttribute('r'));
    const circumference = 2 * Math.PI * r;
    circle.style.strokeDasharray = circumference.toFixed(2);
    circle.style.strokeDashoffset = circumference.toFixed(2);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setDisplay(to);
      revealRing();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            animateNumber();
            revealRing();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();

    function animateNumber() {
      const duration = 1400;
      let start = null;

      function step(timestamp) {
        if (start === null) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(to * eased));
        if (progress < 1) window.requestAnimationFrame(step);
      }

      window.requestAnimationFrame(step);
    }

    function revealRing() {
      const circle = circleRef.current;
      if (!circle || typeof percent !== 'number') return;
      const circumference = parseFloat(circle.style.strokeDasharray) || 0;
      const offset = circumference * (1 - percent / 100);
      window.requestAnimationFrame(() => {
        circle.style.strokeDashoffset = offset.toFixed(2);
      });
    }
  }, [to, percent]);

  return (
    <div className="stat" ref={wrapperRef}>
      {typeof percent === 'number' && (
        <svg className="stat__ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle className="stat__ring-track" cx="60" cy="60" r="52" />
          <circle className="stat__ring-value" ref={circleRef} cx="60" cy="60" r="52" />
        </svg>
      )}
      <div className="stat__number">
        {display}
        {suffix}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}
