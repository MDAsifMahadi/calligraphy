'use client';

import { useEffect, useState } from 'react';
import { useTheme } from './ThemeProvider';
import usePendingOrders from './usePendingOrders';
import Link from 'next/link';

const links = [
  { href: '#home', label: 'হোম' },
  { href: '#gallery', label: 'ক্যালিগ্রাফি' },
  { href: '#contact', label: 'যোগাযোগ' },
];

export default function Header() {
  const [showBar, setShowBar] = useState(false);
  const { theme, toggle } = useTheme();
  const { count } = usePendingOrders();

  useEffect(() => {
    const onScroll = () => {
      setShowBar(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <nav
        className={
          'pointer-events-auto mt-4 rounded-full border px-2 sm:px-4 py-2 backdrop-blur transition-all duration-500 ' +
          (showBar
            ? 'border-black/10 bg-white/70 shadow-sm dark:border-white/10 dark:bg-black/40'
            : 'border-transparent bg-transparent')
        }
        aria-label="Primary"
      >
        <ul className="flex items-center gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                className="inline-block rounded-full px-4 py-2 text-sm font-medium text-black/80 hover:text-black hover:bg-black/5 dark:text-white/90 dark:hover:text-white dark:hover:bg-white/10"
                href={l.href}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pl-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="pointer-events-auto inline-flex items-center rounded-full p-2 text-black hover:bg-black/5 dark:text-white dark:hover:bg-white/10"
            >
              {theme === 'dark' ? (
                // Sun icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 4V2M12 22v-2M4 12H2m20 0h-2M5.64 5.64L4.22 4.22m15.56 15.56-1.42-1.42M5.64 18.36 4.22 19.78m15.56-15.56-1.42 1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              ) : (
                // Moon icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </li>
          <li className="pl-1">
            <Link
              href="/orders"
              aria-label="Orders"
              className="pointer-events-auto relative inline-flex items-center rounded-full p-2 text-black hover:bg-black/5 dark:text-white dark:hover:bg-white/10"
            >
              {/* Bag icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M6 7h12l-1 13H7L6 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M9 7a3 3 0 1 1 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-primary text-black text-[11px] leading-[18px] text-center font-bold px-1">
                  {count}
                </span>
              )}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}