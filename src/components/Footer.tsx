'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  if (pathname === '/login') {
    return null;
  }

  return (
    <footer className="bg-[#F2EEE7]/90 border-t border-[#1D211C]/10 mt-20 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Couple Monogram */}
          <div className="relative w-16 h-16 rounded-full bg-[#FAF8F5] mb-4 overflow-hidden">
            <Image
              src="/images/monograma.png"
              alt="Monograma Inês & António"
              fill
              unoptimized
              sizes="128px"
              className="object-contain"
            />
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl text-[#1D211C] tracking-[0.04em] mb-1.5">
            Inês & António
          </h3>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#5F635B] mb-7">
            22 de maio de 2027 • Senhora da Hora & Freamunde
          </p>

          <div className="w-14 h-px bg-[#1D211C]/15 mb-8" />

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-8 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F635B]">
            <Link href="/" className="hover:text-[#153B1D] transition-colors">
              Início
            </Link>
            <Link href="/rsvp" className="hover:text-[#153B1D] transition-colors">
              RSVP
            </Link>
            <Link href="/lista-casamento" className="hover:text-[#153B1D] transition-colors">
              Lista de Casamento
            </Link>
            <Link href="/faq" className="hover:text-[#153B1D] transition-colors">
              FAQ
            </Link>
            <Link href="/contactos" className="hover:text-[#153B1D] transition-colors">
              Contactos
            </Link>
          </nav>

          <p className="text-xs text-[#5F635B] font-light max-w-md mx-auto leading-relaxed mb-5">
            Feito com todo o carinho para partilhar este momento inesquecível com a nossa família e amigos.
          </p>

          <div className="text-[11px] text-[#8C9086]">
            <span>© 2027 Casamento de Inês & António. Todos os direitos reservados.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
