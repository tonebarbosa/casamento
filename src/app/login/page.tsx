'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get('redirect') || '/';
  const redirectTarget =
    rawRedirect.startsWith('/') && !rawRedirect.startsWith('//') ? rawRedirect : '/';

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setErrorMessage('Por favor, introduza a palavra-passe do convite.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Código incorreto. Por favor tente novamente.');
        setLoading(false);
        return;
      }

      router.push(redirectTarget);
      router.refresh();
    } catch {
      setErrorMessage('Ocorreu um erro de ligação. Por favor tente novamente.');
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md p-8 sm:p-10 rounded-xl bg-[#FAF8F5]/92 backdrop-blur-xl border border-[#1D211C]/15 shadow-2xl animate-fade-in text-center">
      <div className="relative mx-auto w-20 h-20 rounded-full bg-[#FAF8F5] mb-5 overflow-hidden">
        <Image
          src="/images/monograma.png"
          alt="Monograma Inês & António"
          fill
          unoptimized
          sizes="160px"
          className="object-contain"
        />
      </div>

      <h1 className="font-serif text-3xl sm:text-4xl text-[#1D211C] mb-1.5 tracking-[-0.01em] font-normal">
        Inês & António
      </h1>

      <p className="text-[11px] uppercase tracking-[0.22em] text-[#7E9062] mb-5 font-medium">
        22 de maio de 2027
      </p>

      <p className="text-sm text-[#5F635B] font-light mb-8 leading-relaxed">
        Seja bem-vindo ao nosso espaço. Por favor, introduza o código de acesso presente no seu convite para entrar.
      </p>

      {errorMessage && (
        <div className="mb-6 p-3.5 rounded-lg bg-red-50/90 border border-red-200 text-xs text-red-800 text-left flex items-start gap-2 animate-fade-in">
          <span className="font-bold">•</span>
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative text-left">
          <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5F635B] mb-2 font-medium">
            Código de Acesso
          </label>
          <div className="relative flex items-center">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Introduza o código do convite"
              autoFocus
              className="w-full px-4 py-3 pr-12 rounded-lg bg-white border border-[#1D211C]/15 text-[#1D211C] placeholder:text-[#8C9086] focus:outline-none focus:border-[#153B1D] transition-colors text-sm tracking-wide"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-[#8C9086] hover:text-[#1D211C] p-1"
              aria-label={showPassword ? 'Ocultar código' : 'Mostrar código'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-editorial w-full py-3.5 disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-[#FAF8F5] border-t-transparent rounded-full animate-spin" />
              <span>A verificar...</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <span>Entrar no Website</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-[#1D211C]/10 text-[11px] text-[#8C9086] tracking-wide">
        <p>Acesso reservado aos convidados • 22 de maio de 2027</p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/back-2.jpg"
          alt="Inês e António"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[center_65%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/60 to-stone-900/40 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 w-full flex justify-center py-10">
        <Suspense fallback={<div className="text-white text-sm">A carregar...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
