'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowRight, MessageCircle } from 'lucide-react';
import { PageHeader, EditorialReveal } from '@/components/MotionPrimitives';

const faqs = [
  {
    question: 'Os convites são nominais? Posso levar um acompanhante?',
    answer:
      'Os nossos convites são pessoais e nominais, pelo que a presença está reservada exclusivamente às pessoas cujo nome consta no convite. Por questões de espaço e organização, não é possível acrescentar acompanhantes ou convidados extra. Agradecemos muito a vossa compreensão e carinho.',
  },
  {
    question: 'Qual é a data limite para responder ao convite?',
    answer:
      'Agradecemos que nos confirmem a vossa presença através da página de RSVP até ao dia 22 de abril de 2027 (22/04/2027).',
  },
];

const usefulInfo = [
  {
    number: '01',
    title: 'Trajeto entre Locais',
    description:
      'A distância entre a Igreja Antiga da Senhora da Hora e a Quinta O Campo é de aproximadamente 35 km (cerca de 30-35 minutos de carro via autoestrada A42).',
  },
  {
    number: '02',
    title: 'Dress Code',
    description:
      'Fato Escuro e Vestido Cerimonial. Elegante, sem sapatilhas, por favor. Apostem em fatos escuros ou vestidos cerimoniais e num calçado confortável que não se prenda no relvado dos jardins.',
  },
  {
    number: '03',
    title: 'Transporte & Regresso',
    description:
      'Serviços como Uber e Bolt operam normalmente na zona. Caso pretendam deixar a vossa viatura na quinta para o dia seguinte, as portas reabrem na manhã seguinte.',
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
      <PageHeader
        eyebrow="Esclarecimentos & Logística"
        title="Perguntas Frequentes"
        description="Reunimos aqui as respostas às questões sobre os convites, os prazos e as recomendações práticas para o dia da celebração."
      />

      {/* Editorial Accordion */}
      <EditorialReveal className="mb-20">
        <div className="border-t border-[#1D211C]/15">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-b border-[#1D211C]/15">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-serif text-xl sm:text-2xl text-[#1D211C] group-hover:text-[#153B1D] transition-colors">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-[#1D211C]/15 flex items-center justify-center text-[#1D211C] shrink-0 group-hover:border-[#153B1D]/40 transition-colors">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-12 text-sm sm:text-base text-[#5F635B] font-light leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </EditorialReveal>

      {/* Useful Travel & Practical Info Board */}
      <EditorialReveal delay={0.08} className="mb-16">
        <div className="mb-8">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#7E9062] font-medium block mb-2">
            Recomendações Práticas
          </span>
          <h2 className="font-serif text-3xl text-[#1D211C] tracking-[-0.01em]">
            Informações Úteis para os Convidados
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#1D211C]/12">
          {usefulInfo.map((info, idx) => (
            <div
              key={info.title}
              className={`py-7 border-b border-[#1D211C]/12 md:border-b-0 ${
                idx < usefulInfo.length - 1 ? 'md:border-r md:border-[#1D211C]/12 md:pr-7' : ''
              } ${idx > 0 ? 'md:pl-7' : ''}`}
            >
              <span className="font-serif text-2xl text-[#7E9062] font-light block mb-3">
                {info.number}
              </span>
              <h3 className="font-serif text-xl text-[#1D211C] mb-2">{info.title}</h3>
              <p className="text-[#5F635B] leading-relaxed font-light text-xs sm:text-sm">
                {info.description}
              </p>
            </div>
          ))}
        </div>
      </EditorialReveal>

      {/* Bottom CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link href="/rsvp" className="btn-editorial">
          <span>Confirmar Presença (RSVP)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link href="/contactos" className="btn-outline-editorial">
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Ainda tem dúvidas? Fale Connosco</span>
        </Link>
      </div>
    </div>
  );
}
