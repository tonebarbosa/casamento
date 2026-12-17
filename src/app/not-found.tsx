import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] w-full flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="max-w-md mx-auto flex flex-col items-center">
        {/* Couple Monogram Badge */}
        <div className="relative w-16 h-16 rounded-full bg-[#FAF8F5] mb-6 overflow-hidden">
          <Image
            src="/images/monograma.png"
            alt="Monograma Inês & António"
            fill
            unoptimized
            sizes="128px"
            className="object-contain"
          />
        </div>

        <span className="font-serif text-7xl sm:text-8xl font-light text-[#7E9062] tracking-widest block mb-2">
          404
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl text-[#1D211C] font-normal tracking-[-0.01em] mb-3">
          Página Não Encontrada
        </h1>

        <div className="w-12 h-px bg-[#1D211C]/20 my-4" />

        <p className="text-sm sm:text-base text-[#5F635B] font-light leading-relaxed mb-8 max-w-sm">
          A página que procura não existe ou foi movida.
        </p>

        <Link
          href="/"
          className="btn-editorial"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Voltar ao Início</span>
        </Link>
      </div>
    </div>
  );
}
