'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Copy, Check, X } from 'lucide-react';
import { PageHeader, EditorialReveal, AnimatedCheckSeal } from '@/components/MotionPrimitives';

interface HoneymoonExperience {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
}

const experiences: HoneymoonExperience[] = [
  {
    id: 'snorkeling',
    title: 'Mergulho & Snorkeling nos Recifes',
    description: 'Exploração dos corais coloridos e fauna marinha tropical em águas cristalinas a dois.',
    price: 100,
    image: '/images/honeymoon-snorkeling.jpg',
    badge: 'Destaque',
  },
  {
    id: 'dinner',
    title: 'Jantar Romântico à Beira-Mar',
    description: 'Mesa privada ao pôr do sol na praia, à luz de velas e com os sabores mais refinados.',
    price: 80,
    image: '/images/honeymoon-dinner.jpg',
    badge: 'Romântico',
  },
  {
    id: 'catamaran',
    title: 'Cruzeiro Privado de Catamarã',
    description: 'Passeio náutico ao fim da tarde para brindar ao nosso amor sob um pôr do sol inesquecível.',
    price: 120,
    image: '/images/honeymoon-catamaran.jpg',
  },
  {
    id: 'bungalow',
    title: 'Noite em Bungalow sobre a Água',
    description: 'Uma estadia mágica numa villa suspensa sobre a lagoa azul turquesa com piscina infinita.',
    price: 180,
    image: '/images/honeymoon-bungalow.jpg',
    badge: 'Exclusivo',
  },
  {
    id: 'spa',
    title: 'Dia de Spa & Massagem Relaxante a Dois',
    description: 'Ritual de bem-estar corporal completo e banhos aromáticos para recuperar energias.',
    price: 90,
    image: '/images/honeymoon-dinner.jpg',
  },
  {
    id: 'adventure',
    title: 'Passeio de Scooter & Rota Gastronómica',
    description: 'Aluguer de scooter e piquenique de degustação de produtos locais pelas aldeias costeiras.',
    price: 60,
    image: '/images/honeymoon-snorkeling.jpg',
  },
];

export default function ListaCasamentoPage() {
  const [copiedIban, setCopiedIban] = useState(false);
  const [selectedExp, setSelectedExp] = useState<HoneymoonExperience | null>(null);
  const [customAmountModal, setCustomAmountModal] = useState(false);

  const [giverName, setGiverName] = useState('');
  const [giverEmail, setGiverEmail] = useState('');
  const [customAmount, setCustomAmount] = useState('50');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [giftSuccess, setGiftSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const officialIban = 'PT50 0033 0000 1234 5678 9012 3';

  const handleCopyIban = () => {
    navigator.clipboard.writeText(officialIban.replace(/\s+/g, ''));
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 3000);
  };

  const openGiftModal = (exp: HoneymoonExperience) => {
    setSelectedExp(exp);
    setCustomAmountModal(false);
    setGiftSuccess(false);
    setErrorMessage('');
  };

  const openCustomModal = () => {
    setSelectedExp({
      id: 'custom',
      title: 'Contribuição Livre de Lua de Mel',
      description: 'Uma oferta com o valor à vossa escolha para nos ajudar a realizar esta viagem de sonho.',
      price: 50,
      image: '/images/novofundo.jpg',
    });
    setCustomAmountModal(true);
    setGiftSuccess(false);
    setErrorMessage('');
  };

  const handleGiftSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedExp) return;

    if (!giverName.trim() || !giverEmail.trim()) {
      setErrorMessage('Por favor, indique o seu nome e email.');
      return;
    }

    const finalAmount = customAmountModal ? parseFloat(customAmount) : selectedExp.price;
    if (isNaN(finalAmount) || finalAmount <= 0) {
      setErrorMessage('Por favor, indique um valor válido.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/gifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          giverName: giverName.trim(),
          giverEmail: giverEmail.trim(),
          message: message.trim(),
          experienceId: selectedExp.id,
          experienceTitle: selectedExp.title,
          amount: finalAmount,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Ocorreu um erro ao registar a sua oferta.');
        setSubmitting(false);
        return;
      }

      setGiftSuccess(true);
      setSubmitting(false);
    } catch {
      setErrorMessage('Ocorreu um erro de ligação. Por favor tente novamente.');
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
      <PageHeader
        eyebrow="Lua de Mel & Mimos"
        title="Lista de Casamento"
        description="A vossa presença é, sem dúvida, o melhor presente que poderíamos receber. Caso pretendam contribuir para a nossa viagem de lua de mel, preparámos uma seleção de experiências."
      />

      {/* Official IBAN Panel */}
      <EditorialReveal className="editorial-panel p-7 sm:p-10 mb-16 max-w-4xl mx-auto bg-[#F2EEE7]/80">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#7E9062] font-medium block mb-2">
              Dados Bancários Oficiais
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1D211C] mb-2">
              Transferência Bancária / IBAN
            </h2>
            <p className="text-xs sm:text-sm text-[#5F635B] font-light mb-5">
              Titulares: <strong className="font-medium text-[#1D211C]">Inês Almeida & António Barbosa</strong> • Millennium BCP
            </p>
            <div className="inline-flex items-center px-4 py-3 bg-[#FAF8F5] border border-[#1D211C]/15 rounded-lg">
              <span className="font-mono text-sm sm:text-base font-medium tracking-wider text-[#1D211C] select-all">
                {officialIban}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
            <button onClick={handleCopyIban} className="btn-editorial">
              {copiedIban ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>IBAN Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar IBAN</span>
                </>
              )}
            </button>

            <button onClick={openCustomModal} className="btn-outline-editorial">
              Oferecer Valor Livre
            </button>
          </div>
        </div>
      </EditorialReveal>

      {/* Catalog Section Title */}
      <EditorialReveal className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-10 border-b border-[#1D211C]/12 gap-3">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#7E9062] font-medium block mb-2">
            Catálogo de Experiências
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1D211C] tracking-[-0.01em]">
            Escolha uma Memória para nos Oferecer
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#5F635B] font-light">
          Selecione a experiência que mais lhe agradar e registe a sua oferta.
        </p>
      </EditorialReveal>

      {/* Grid of Experiences */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {experiences.map((exp, idx) => (
          <EditorialReveal
            key={exp.id}
            delay={idx * 0.05}
            className="editorial-panel overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#1D211C]/10">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#7E9062] font-medium">
                    {exp.badge || 'Lua de Mel'}
                  </span>
                  <span className="font-serif text-xl font-medium text-[#1D211C]">
                    {exp.price} €
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#1D211C] mb-2">
                  {exp.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5F635B] font-light leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={() => openGiftModal(exp)}
                className="btn-outline-editorial w-full"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Oferecer esta Experiência</span>
              </button>
            </div>
          </EditorialReveal>
        ))}
      </div>

      {/* Modal for Offering an Experience */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1D211C]/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedExp(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#FAF8F5] rounded-xl p-6 sm:p-8 shadow-2xl border border-[#1D211C]/15 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedExp(null)}
                className="absolute top-5 right-5 text-[#5F635B] hover:text-[#1D211C] p-1"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              {giftSuccess ? (
                <div className="text-center py-4">
                  <AnimatedCheckSeal className="mb-5" />
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#7E9062] font-medium block mb-1.5">
                    Oferta Registada
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1D211C] mb-2">
                    Muito Obrigado, {giverName}!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5F635B] font-light leading-relaxed mb-6">
                    A sua oferta de <strong>{selectedExp.title}</strong> ({customAmountModal ? customAmount : selectedExp.price} €) foi registada com todo o nosso agradecimento.
                  </p>

                  <div className="p-4 rounded-lg bg-[#F2EEE7] border border-[#1D211C]/12 text-left text-xs text-[#1D211C] space-y-2 mb-6">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#5F635B] font-medium">
                      Passos para Concluir a Oferta
                    </p>
                    <p>1. Efetue a transferência para o IBAN: <span className="font-mono font-medium">{officialIban}</span></p>
                    <p>2. Descritivo da transferência: <span className="font-medium">Casamento - {giverName}</span></p>
                    <p>3. Enviaremos uma confirmação para <strong>{giverEmail}</strong>.</p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedExp(null);
                      setGiftSuccess(false);
                    }}
                    className="btn-editorial px-8"
                  >
                    Concluir
                  </button>
                </div>
              ) : (
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E9062] font-medium block mb-1.5">
                    Presentear os Noivos
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1D211C] mb-2">
                    {selectedExp.title}
                  </h3>
                  <p className="text-xs text-[#5F635B] font-light mb-6">
                    {selectedExp.description}
                  </p>

                  {errorMessage && (
                    <div className="p-3 mb-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                      {errorMessage}
                    </div>
                  )}

                  <form onSubmit={handleGiftSubmit} className="space-y-4">
                    {customAmountModal ? (
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5F635B] mb-1.5 font-medium">
                          Valor da Contribuição (€)
                        </label>
                        <input
                          type="number"
                          min="5"
                          step="5"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          required
                          className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#1D211C]/15 text-[#1D211C] text-sm font-medium focus:outline-none focus:border-[#153B1D]"
                        />
                      </div>
                    ) : (
                      <div className="p-4 rounded-lg bg-[#F2EEE7]/80 border border-[#1D211C]/12 flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.14em] text-[#5F635B]">Valor da Experiência</span>
                        <span className="font-serif text-2xl font-medium text-[#153B1D]">{selectedExp.price} €</span>
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5F635B] mb-1.5 font-medium">
                        O Seu Nome Completo
                      </label>
                      <input
                        type="text"
                        value={giverName}
                        onChange={(e) => setGiverName(e.target.value)}
                        placeholder="Ex: Pedro Oliveira"
                        required
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#1D211C]/15 text-[#1D211C] text-sm focus:outline-none focus:border-[#153B1D]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5F635B] mb-1.5 font-medium">
                        O Seu Email
                      </label>
                      <input
                        type="email"
                        value={giverEmail}
                        onChange={(e) => setGiverEmail(e.target.value)}
                        placeholder="Ex: pedro.oliveira@exemplo.pt"
                        required
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#1D211C]/15 text-[#1D211C] text-sm focus:outline-none focus:border-[#153B1D]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5F635B] mb-1.5 font-medium">
                        Mensagem / Votos para os Noivos (Opcional)
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Deixem uma mensagem especial para a nossa viagem..."
                        rows={3}
                        className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#1D211C]/15 text-[#1D211C] text-sm focus:outline-none focus:border-[#153B1D]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-editorial w-full py-3.5 disabled:opacity-50"
                      >
                        {submitting ? (
                          <span>A registar...</span>
                        ) : (
                          <span>Confirmar & Receber Dados de Pagamento</span>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
