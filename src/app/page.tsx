'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ArrowRight, Navigation, Compass } from 'lucide-react';
import EditorialOpening, { EditorialOpeningConfig } from '@/components/EditorialOpening';
import { EditorialReveal } from '@/components/MotionPrimitives';

/**
 * Easily customize monogram, names, dates, copy, and photography here.
 */
const OPENING_CONFIG: Partial<EditorialOpeningConfig> = {
  partner1Initial: 'I',
  partner2Initial: 'A',
  monogramSrc: '/images/monograma.png',
  monogramAlt: 'Monograma Inês & António',
  invitationPatternSrc: '/images/tras.jpg',
  //heroPhotoSrc: '/images/back-2.jpg',
  //heroPhotoSrc: '/videos/back.mp4',
  heroPhotoSrc: '/videos/clip-gq.mp4',
  heroPhotoAlt: 'Casamento Inês & António',
  heroBadgeText: 'Juntem-se a nós neste grande dia',
  coupleNames: 'Inês & António',
  weddingDateLocation: '22 de maio de 2027 • Senhora da Hora & Freamunde',
  envelopePrompt: 'O Início do nosso "Para Sempre"',
  invitationEyebrow: 'Convite de Casamento',
  invitationTitle: 'Estão Convidados!',
  couplePhotoSrc: '/images/back-2.jpg',
  couplePhotoAlt: 'Inês & António',
  couplePhotoCaption: 'Inês & António • 22.05.2027',
};

const moments = [
  {
    category: 'Cerimónia Religiosa',
    time: '13:00',
    title: 'Igreja Antiga da Senhora da Hora',
    address: 'Av. Sra. da Hora 360, 4460-282 Sra. da Hora',
    description:
      //'Uma igreja histórica e acolhedora na Senhora da Hora que será o palco da nossa união solene e da bênção das nossas alianças.',
      '',
    //image: '/images/igrejaantiga.jpg',
    image: '/images/img_sem_fundo.png',
    imageAlt: 'Igreja Antiga da Senhora da Hora',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Capela+Nossa+Senhora+da+Hora',
    wazeUrl: 'https://waze.com/ul?q=Igreja+antiga+da+Senhora+da+Hora',
  },
  {
    category: 'Copo de Água & Festa',
    time: '15:30',
    title: 'Quinta O Campo',
    address: 'R. do Viso 273, Freamunde',
    description:
      //'Um cenário idílico com jardins verdejantes, gastronomia excecional e muita música onde brindaremos e dançaremos pela noite dentro.',
      '',
    image: '/images/quinta_sem_fundo.png',
    imageAlt: 'Quinta O Campo em Freamunde',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Quinta+O+Campo+Freamunde',
    wazeUrl: 'https://waze.com/ul?q=Quinta+O+Campo+Freamunde',
  },
];

const quickIndex = [
  {
    number: '01',
    title: 'RSVP',
    description:
      'Confirma a tua presença até 22 de abril de 2027 e indica-nos preferências/restrições alimentares.',
    href: '/rsvp',
    cta: 'Confirmar Presença',
  },
  {
    number: '02',
    title: 'Lista de Casamento',
    description:
      //'Consulte o nosso IBAN oficial e ofereça experiências da nossa viagem de lua de mel.',
      'Em breve, daremos mais informações de como nos ajudarem!',
    href: '/lista-casamento',
    //cta: 'Ver Experiências',
    cta: 'Ver Mais',
  },
  {
    number: '03',
    title: 'Perguntas Frequentes',
    description:
      'Esclarecimentos sobre os convites nominais, prazos de confirmação, vestuário e logística.',
    href: '/faq',
    cta: 'Consultar FAQ',
  },
];

export default function HomePage() {
  return (
    <EditorialOpening config={OPENING_CONFIG}>
      {/* Editorial Program Section */}
      <section id="programa" className="py-20 sm:py-28 bg-[#F2EEE7] border-y border-[#1D211C]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between pb-10 mb-14 border-b border-[#1D211C]/12 gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#7E9062] font-medium block mb-2">
                Programa do Dia
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1D211C] tracking-[-0.02em]">
                Momentos da Celebração
              </h2>
            </div>
            <p className="text-sm text-[#5F635B] font-light max-w-sm">
              Sábado, 22 de maio de 2027. Do altar da Senhora da Hora aos jardins de Freamunde.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {moments.map((moment, idx) => (
              <EditorialReveal key={moment.title} delay={idx * 0.1} className="flex flex-col justify-between group">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden mb-6">
                    <Image
                      src={moment.image}
                      alt={moment.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#7E9062] font-medium pb-3 mb-4 border-b border-[#1D211C]/10">
                    <span>{moment.category}</span>
                    <span className="text-[#1D211C] font-semibold">{moment.time}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1D211C] tracking-[-0.01em] mb-2">
                    {moment.title}
                  </h3>
                  <p className="text-xs tracking-wider text-[#5F635B] mb-4 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#7E9062] shrink-0" />
                    <span>{moment.address}</span>
                  </p>
                  <p className="text-sm text-[#5F635B] font-light leading-relaxed mb-7">
                    {moment.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={moment.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-editorial text-[11px] flex-1"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                  </a>
                  <a
                    href={moment.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-editorial text-[11px] flex-1"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Waze</span>
                  </a>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Quick Navigation Index */}
      <section className="py-20 sm:py-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <EditorialReveal className="mb-12">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#7E9062] font-medium block mb-2">
            Guia dos Convidados
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1D211C] tracking-[-0.02em]">
            Informações Essenciais
          </h2>
        </EditorialReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#1D211C]/12">
          {quickIndex.map((item, idx) => (
            <EditorialReveal
              key={item.number}
              delay={idx * 0.08}
              className={`py-8 md:py-10 flex flex-col justify-between border-b border-[#1D211C]/12 md:border-b-0 ${
                idx < quickIndex.length - 1 ? 'md:border-r md:border-[#1D211C]/12 md:pr-8' : ''
              } ${idx > 0 ? 'md:pl-8' : ''}`}
            >
              <div>
                <span className="font-serif text-3xl text-[#7E9062] font-light block mb-4">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl text-[#1D211C] mb-3">{item.title}</h3>
                <p className="text-sm text-[#5F635B] leading-relaxed font-light mb-8">
                  {item.description}
                </p>
              </div>

              <Link
                href={item.href}
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-[#153B1D] hover:opacity-75 transition-opacity w-fit"
              >
                <span className="border-b border-[#153B1D]/40 pb-0.5">{item.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </EditorialReveal>
          ))}
        </div>
      </section>
    </EditorialOpening>
  );
}
