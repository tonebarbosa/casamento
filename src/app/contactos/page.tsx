'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { PageHeader, EditorialReveal } from '@/components/MotionPrimitives';

const contacts = [
  {
    role: 'A Noiva',
    name: 'Inês Almeida',
    phoneDisplay: '+351 934 708 544',
    phoneHref: 'tel:+351934708544',
    email: 'valenteines12@gmail.com',
    whatsappHref:
      'https://wa.me/351934708544?text=Olá%20Inês!%20Tenho%20uma%20dúvida%20sobre%20o%20casamento.',
  },
  {
    role: 'O Noivo',
    name: 'António Barbosa',
    phoneDisplay: '+351 937 119 826',
    phoneHref: 'tel:+351937119826',
    email: 'a.f.barbosa2001@gmail.com',
    whatsappHref:
      'https://wa.me/351937119826?text=Olá%20António!%20Tenho%20uma%20dúvida%20sobre%20o%20casamento.',
  },
];

export default function ContactosPage() {
  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
      <PageHeader
        eyebrow="Fale Connosco"
        title="Contactos"
        description="Estamos totalmente disponíveis para esclarecer qualquer dúvida ou questão. Não hesitem em entrar em contacto connosco a qualquer momento."
      />

      {/* Couple Contact Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
        {contacts.map((person, idx) => (
          <EditorialReveal
            key={person.name}
            delay={idx * 0.08}
            className="editorial-panel p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#7E9062] font-medium block mb-2">
                {person.role}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1D211C] tracking-[-0.01em] mb-6 pb-5 border-b border-[#1D211C]/10">
                {person.name}
              </h2>

              <div className="space-y-4 mb-8 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#7E9062] shrink-0" />
                  <a
                    href={person.phoneHref}
                    className="text-[#1D211C] hover:text-[#153B1D] font-medium transition-colors"
                  >
                    {person.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#7E9062] shrink-0" />
                  <a
                    href={`mailto:${person.email}`}
                    className="text-[#5F635B] hover:text-[#153B1D] transition-colors truncate"
                  >
                    {person.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={person.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial w-full"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Enviar Mensagem por WhatsApp</span>
            </a>
          </EditorialReveal>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-[#5F635B]">
        <span>Procura respostas rápidas?</span>
        <Link
          href="/faq"
          className="inline-flex items-center gap-1 text-[#153B1D] font-medium border-b border-[#153B1D]/40 hover:opacity-75 transition-opacity"
        >
          <span>Consultar Perguntas Frequentes (FAQ)</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
