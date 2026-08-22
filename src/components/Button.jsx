'use client';

import Link from 'next/link';
import { useRipple } from './useRipple';

export default function Button({
  href,
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const onPointerDown = useRipple();
  const base = variant === 'text' ? 'btn-text' : `btn btn-${variant}`;
  const classes = `${base} ripple-surface ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} onPointerDown={onPointerDown} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onPointerDown={onPointerDown} {...rest}>
      {children}
    </button>
  );
}
