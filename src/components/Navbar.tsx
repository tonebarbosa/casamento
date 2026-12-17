'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, LogOut } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (pathname === '/login') {
    return null;
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  const navLinks = [
    { href: '/', label: 'Início' },
    { href: '/rsvp', label: 'RSVP' },
    { href: '/lista-casamento', label: 'Lista de Casamento' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contactos', label: 'Contactos' },
  ];

  const isHeroTop = pathname === '/' && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isHeroTop
            ? 'bg-transparent py-5 border-b border-white/10'
            : 'bg-[#FAF8F5]/90 backdrop-blur-md py-3.5 border-b border-[#1D211C]/10'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand + Monogram */}
            <Link
              href="/"
              className="group flex items-center gap-3 focus:outline-none"
            >
              <span className="relative w-9 h-9 rounded-full bg-[#FAF8F5] overflow-hidden shrink-0">
                <Image
                  src="/images/monograma.png"
                  alt="Monograma Inês & António"
                  fill
                  unoptimized
                  sizes="64px"
                  className="object-contain"
                />
              </span>
              <span
                className={`font-serif text-xl sm:text-2xl tracking-[0.12em] transition-colors ${isHeroTop
                    ? 'text-white group-hover:text-amber-200'
                    : 'text-[#1D211C] group-hover:text-[#153B1D]'
                  }`}
              >
                Inês & António
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${isHeroTop
                        ? isActive
                          ? 'text-white'
                          : 'text-white/75 hover:text-white'
                        : isActive
                          ? 'text-[#153B1D]'
                          : 'text-[#5F635B] hover:text-[#1D211C]'
                      }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className={`absolute left-0 right-0 -bottom-0.5 h-px ${isHeroTop ? 'bg-amber-300' : 'bg-[#153B1D]'
                          }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="hidden lg:flex items-center gap-2">

              <button
                onClick={handleLogout}
                title="Sair do Website"
                className={`p-2 rounded-full transition-colors ${isHeroTop
                    ? 'text-white/75 hover:text-white hover:bg-white/10'
                    : 'text-[#5F635B] hover:text-[#1D211C] hover:bg-[#1D211C]/5'
                  }`}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Burger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-lg transition-colors focus:outline-none ${isHeroTop
                    ? 'text-white hover:bg-white/10'
                    : 'text-[#1D211C] hover:bg-[#1D211C]/5'
                  }`}
                aria-label="Abrir menu de navegação"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#1D211C]/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-[#FAF8F5] p-6 flex flex-col justify-between overflow-y-auto border-l border-[#1D211C]/10"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#1D211C]/10">
                  <span className="font-serif text-2xl tracking-[0.1em] text-[#1D211C]">
                    Inês & António
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-[#5F635B] hover:text-[#1D211C]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 divide-y divide-[#1D211C]/10">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between py-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors ${isActive ? 'text-[#153B1D] font-semibold' : 'text-[#5F635B] hover:text-[#1D211C]'
                          }`}
                      >
                        <span>{link.label}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#153B1D]" />}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-[#1D211C]/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.18em] text-[#5F635B] hover:text-[#1D211C]"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Terminar Sessão</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
