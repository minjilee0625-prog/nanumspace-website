'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from './Button';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

const NAV_ITEMS = [
  { key: 'home', label: '홈', href: '/' },
  { key: 'about', label: '회사소개', href: '/about' },
  { key: 'services', label: '사업/서비스', href: '/services' },
  { key: 'research', label: '연구/실적', href: '/research' },
  { key: 'careers', label: '채용/문의', href: '/careers' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero');
    if (!hero) {
      setOverHero(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { threshold: 0, rootMargin: '-76px 0px 0px 0px' }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    function handleKeydown(event) {
      if (event.key === 'Escape') setDrawerOpen(false);
    }
    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  function isActive(href) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  }

  return (
    <>
      <header className="site-header" data-over-hero={overHero}>
        <div className="container site-header__bar">
          <Link className="site-header__logo" href="/">
            <Image
              src={`${BASE_PATH}/logo/nanumspace-logo.png`}
              alt="NANUMSPACE"
              width={115}
              height={38}
              priority
              className="site-header__logo-img"
            />
          </Link>

          <nav className="site-nav" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                className="site-nav__link"
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <Button href="/careers#contact-form">문의하기</Button>
            <button
              className="nav-toggle icon-btn"
              type="button"
              aria-label="메뉴 열기"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <span className="nav-toggle__bar">
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-drawer" id="mobile-drawer" data-open={drawerOpen}>
        <div className="mobile-drawer__scrim" onClick={() => setDrawerOpen(false)} />
        <div className="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="모바일 메뉴">
          <button
            className="mobile-drawer__close icon-btn"
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => setDrawerOpen(false)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <nav aria-label="모바일 메뉴">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                className="mobile-drawer__link"
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button href="/careers#contact-form">문의하기</Button>
        </div>
      </div>
    </>
  );
}
