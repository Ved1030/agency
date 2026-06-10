'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Sun, Moon } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/constants/site';
import { useTheme } from '@/hooks/useTheme';
import MobileNav from '@/components/ui/MobileNav';
import { cn } from '@/lib/helpers';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { theme, toggleTheme, mounted } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-[var(--z-navbar)] transition-all duration-300',
          isScrolled
            ? 'bg-[var(--background)]/80 backdrop-blur-xl border-b border-[var(--border)] shadow-sm'
            : isHome
              ? 'bg-transparent'
              : 'bg-[var(--background)]/80 backdrop-blur-xl border-b border-[var(--border)]'
        )}
      >
        <div className="mx-auto max-w-[var(--container-2xl)] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link
              href="/"
              className={cn(
                'text-xl sm:text-2xl font-bold tracking-tight transition-colors',
                !isScrolled && isHome
                  ? 'text-white'
                  : 'text-[var(--foreground)]'
              )}
            >
              {SITE.name}
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                    pathname === link.href
                      ? !isScrolled && isHome
                        ? 'text-white bg-white/10'
                        : 'text-[var(--primary)] bg-[var(--primary-muted)]'
                      : !isScrolled && isHome
                        ? 'text-zinc-300 hover:text-white hover:bg-white/10'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {mounted && (
                <button
                  onClick={toggleTheme}
                  className={cn(
                    'p-2 rounded-lg transition-all duration-200',
                    !isScrolled && isHome
                      ? 'text-zinc-300 hover:text-white hover:bg-white/10'
                      : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
                  )}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                  {theme === 'dark' ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                </button>
              )}

              <Link
                href="/contact"
                className={cn(
                  'hidden sm:inline-flex items-center px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-200',
                  !isScrolled && isHome
                    ? 'bg-white text-zinc-900 hover:bg-white/90'
                    : 'bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90'
                )}
              >
                Start a Project
              </Link>

              <button
                onClick={() => setIsMobileOpen(true)}
                className={cn(
                  'md:hidden p-2 rounded-lg transition-colors',
                  !isScrolled && isHome
                    ? 'text-white hover:bg-white/10'
                    : 'text-[var(--foreground)] hover:bg-[var(--muted)]'
                )}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <MobileNav isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}
