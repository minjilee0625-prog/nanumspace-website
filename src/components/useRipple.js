'use client';

import { useCallback } from 'react';

export function useRipple() {
  return useCallback((event) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.6;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = event.clientX - rect.left - size / 2 + 'px';
    ripple.style.top = event.clientY - rect.top - size / 2 + 'px';

    target.appendChild(ripple);
    window.setTimeout(() => {
      ripple.remove();
    }, 650);
  }, []);
}
