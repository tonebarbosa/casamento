'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { User, Send, AlertCircle, X } from 'lucide-react';
import { PageHeader, AnimatedCheckSeal, EditorialReveal } from '@/components/MotionPrimitives';

interface GuestFormItem {
  name: string;
  isVegan: boolean;
  isVegetarian: boolean;
}

export default function RsvpPage() {
  const [guestCount, setGuestCount] = useState<number>(1);
  const [guests, setGuests] = useState<GuestFormItem[]>([
    { name: '', isVegan: false, isVegetarian: false },
  ]);

  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleGuestCountChange = (count: number) => {
    setGuestCount(count);
    setGuests((prev) => {
      const newGuests = [...prev];
      if (count > prev.length) {
        for (let i = prev.length; i < count; i++) {
          newGuests.push({ name: '', isVegan: false, isVegetarian: false });
        }
      } else {
        newGuests.splice(count);
      }
      return newGuests;
    });
  };

  const handleGuestNameChange = (index: number, name: string) => {
    setGuests((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], name };
      return copy;
    });
  };

  const handleDietaryToggle = (index: number, type: 'isVegan' | 'isVegetarian') => {
    setGuests((prev) => {
      const copy = [...prev];
      copy[index] = {
        ...copy[index],
        [type]: !copy[index][type],
      };
      return copy;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    for (let i = 0; i < guests.length; i++) {
      if (!guests[i].name.trim()) {
        setErrorMessage(`Por favor, indique o nome do convidado nº ${i + 1}.`);
        return;
      }
    }

    setShowConfirmModal(true);
  };

  const confirmAndSubmit = async () => {
    setShowConfirmModal(false);
    setSubmitting(true);

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestCount,
          notes: notes.trim(),
          guests,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Ocorreu um erro ao submeter a confirmação.');
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
      setSubmitting(false);
    } catch {
      setErrorMessage('Ocorreu um erro de ligação ao servidor. Por favor tente novamente.');
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
      <PageHeader
        eyebrow="Confirmação de Presença"
        title="RSVP"
        description="A vossa presença é indispensável para nós. Por favor, confirmem se poderão estar presentes e indiquem quaisquer preferências alimentares."
      />

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-panel p-8 sm:p-12 text-center max-w-xl mx-auto"
        >
          <AnimatedCheckSeal className="mb-6" />

          <span className="text-[11px] uppercase tracking-[0.22em] text-[#7E9062] font-medium block mb-2">
            Presença Confirmada
          </span>
          <h2 className="font-serif text-3xl text-[#1D211C] mb-4">
            Muito Obrigado{guests[0]?.name ? `, ${guests[0].name}` : ''}!
          </h2>
          <p className="text-sm text-[#5F635B] font-light leading-relaxed mb-8">
            Recebemos a confirmação para <strong>{guestCount} {guestCount === 1 ? 'pessoa' : 'pessoas'}</strong> com sucesso. Mal podemos esperar por partilhar este dia convosco.
          </p>

          <div className="p-5 rounded-lg bg-[#F2EEE7]/70 border border-[#1D211C]/10 text-left mb-8 text-xs text-[#1D211C]">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#5F635B] font-medium mb-3">
              Convidados Registados
            </p>
            <div className="divide-y divide-[#1D211C]/10">
              {guests.map((g, idx) => (
                <div key={idx} className="flex items-center justify-between py-2">
                  <span>{g.name}</span>
                  <span className="text-[#5F635B]">
                    {g.isVegan && 'Vegan'}
                    {g.isVegan && g.isVegetarian && ' / '}
                    {g.isVegetarian && 'Vegetariano'}
                    {!g.isVegan && !g.isVegetarian && 'Normal'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setSubmitted(false);
              setGuests([{ name: '', isVegan: false, isVegetarian: false }]);
              setGuestCount(1);
              setNotes('');
            }}
            className="btn-outline-editorial"
          >
            Submeter Outra Confirmação
          </button>
        </motion.div>
      ) : (
        <EditorialReveal>
          <form onSubmit={handleSubmit} className="space-y-8">
            {errorMessage && (
              <div className="p-4 rounded-lg bg-red-50/90 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                <span className="font-bold">•</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* 01: Select Number of Guests */}
            <div className="editorial-panel p-6 sm:p-8">
              <div className="pb-4 mb-6 border-b border-[#1D211C]/10">
                <span className="font-serif text-lg text-[#7E9062] block mb-1">01</span>
                <h2 className="font-serif text-2xl text-[#1D211C]">
                  Número de Convidados a Responder
                </h2>
                <p className="text-xs text-[#5F635B] font-light mt-1">
                  Quantas pessoas do seu convite estarão presentes?
                </p>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                  const active = guestCount === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleGuestCountChange(num)}
                      className={`relative py-3 rounded-lg font-serif text-lg font-medium transition-colors cursor-pointer ${
                        active
                          ? 'text-[#FAF8F5]'
                          : 'bg-white/70 border border-[#1D211C]/12 text-[#1D211C] hover:border-[#153B1D]/40'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="rsvp-count-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#153B1D]"
                        />
                      )}
                      <span className="relative z-10">{num}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02: Guests Names & Dietary preferences */}
            <div className="editorial-panel p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-[#1D211C]/10">
                <span className="font-serif text-lg text-[#7E9062] block mb-1">02</span>
                <h2 className="font-serif text-2xl text-[#1D211C]">
                  Identificação & Dieta dos Convidados
                </h2>
                <p className="text-xs text-[#5F635B] font-light mt-1">
                  Indique o nome de cada pessoa e assinale se tem regime vegan ou vegetariano.
                </p>
              </div>

              <div className="divide-y divide-[#1D211C]/10">
                <AnimatePresence initial={false}>
                  {guests.map((guest, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="py-5 first:pt-1 last:pb-1 space-y-3"
                    >
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7E9062] flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        Convidado {idx + 1}
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                        <div className="sm:col-span-2">
                          <input
                            type="text"
                            value={guest.name}
                            onChange={(e) => handleGuestNameChange(idx, e.target.value)}
                            placeholder={`Nome Completo do Convidado ${idx + 1}`}
                            required
                            className="w-full px-4 py-2.5 rounded-lg bg-white/80 border border-[#1D211C]/15 text-[#1D211C] placeholder:text-[#8C9086] text-sm focus:outline-none focus:border-[#153B1D] transition-colors"
                          />
                        </div>

                        <div className="flex items-center gap-5 text-xs text-[#1D211C]">
                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={guest.isVegan}
                              onChange={() => handleDietaryToggle(idx, 'isVegan')}
                              className="w-4 h-4 rounded accent-[#153B1D]"
                            />
                            <span>Vegan</span>
                          </label>

                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={guest.isVegetarian}
                              onChange={() => handleDietaryToggle(idx, 'isVegetarian')}
                              className="w-4 h-4 rounded accent-[#153B1D]"
                            />
                            <span>Vegetariano</span>
                          </label>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* 03: Optional Notes */}
            <div className="editorial-panel p-6 sm:p-8 space-y-5">
              <div className="pb-4 border-b border-[#1D211C]/10">
                <span className="font-serif text-lg text-[#7E9062] block mb-1">03</span>
                <h2 className="font-serif text-2xl text-[#1D211C]">
                  Observações Adicionais
                </h2>
                <p className="text-xs text-[#5F635B] font-light mt-1">
                  Indique alergias, intolerâncias ou outras notas importantes para o dia do casamento.
                </p>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5F635B] mb-2 font-medium">
                  Observações ou Restrições Adicionais (Opcional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Alergias graves (glúten, marisco, frutos secos), cadeira de bebé necessária, etc."
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg bg-white/80 border border-[#1D211C]/15 text-[#1D211C] placeholder:text-[#8C9086] text-sm focus:outline-none focus:border-[#153B1D] transition-colors"
                />
              </div>
            </div>

            <div className="text-center pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="btn-editorial px-10 py-4 disabled:opacity-50"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-[#FAF8F5] border-t-transparent rounded-full animate-spin" />
                    <span>A Registar Confirmação...</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-3.5 h-3.5" />
                    <span>Submeter Confirmação de Presença</span>
                  </span>
                )}
              </button>
              <p className="text-xs text-[#5F635B] mt-3 font-light">
                Por favor, confirme a sua presença até 22 de abril de 2027 (22/04/2027).
              </p>
              <p className="text-xs text-[#5F635B] mt-3 font-light">
                Ao submeter a confirmação de presença, assume-se que se leram as FAQs.
              </p>
            </div>
          </form>
        </EditorialReveal>
      )}

      {/* Confirmation Alert Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1D211C]/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setShowConfirmModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#FAF8F5] rounded-xl p-6 sm:p-8 shadow-2xl border border-[#1D211C]/15"
            >
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="absolute top-5 right-5 text-[#5F635B] hover:text-[#1D211C] p-1"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#E4E9DC]/70 border border-[#153B1D]/20 flex items-center justify-center text-[#153B1D] shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-2xl text-[#1D211C]">
                  Antes de Confirmar
                </h3>
              </div>

              <div className="space-y-3 text-sm text-[#5F635B] font-light leading-relaxed mb-7">
                <p>
                  Antes de submeter, por favor confirma que leste as{' '}
                  <Link
                    href="/faq"
                    className="text-[#153B1D] font-medium underline underline-offset-4 hover:opacity-75"
                  >
                    Perguntas Frequentes (FAQ)
                  </Link>{' '}
                  relativamente aos convites nominais.
                </p>
                <p>
                  Os nomes preenchidos correspondem exatamente aos nomes que constam no convite?
                </p>

                <div className="p-3.5 rounded-lg bg-[#F2EEE7]/80 border border-[#1D211C]/10 text-xs text-[#1D211C] space-y-1">
                  {guests.map((g, idx) => (
                    <div key={idx} className="font-medium">
                      • {g.name.trim()}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="btn-outline-editorial flex-1"
                >
                  Rever
                </button>
                <button
                  type="button"
                  onClick={confirmAndSubmit}
                  className="btn-editorial flex-1"
                >
                  Confirmar e Submeter
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
