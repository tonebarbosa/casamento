'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Users, Utensils, Gift, RefreshCw } from 'lucide-react';

interface RsvpItem {
  id: string;
  responsible_name: string;
  responsible_email: string;
  responsible_phone: string;
  guest_count: number;
  notes?: string;
  created_at: string;
  guests: Array<{ name: string; isVegan: boolean | number; isVegetarian: boolean | number }>;
}

interface GiftItem {
  id: string;
  giver_name: string;
  giver_email: string;
  message?: string;
  experience_title: string;
  amount: number;
  created_at: string;
}

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    stats: {
      rsvpsCount: number;
      totalGuests: number;
      veganCount: number;
      vegetarianCount: number;
      giftsCount: number;
      totalGiftAmount: number;
    };
    rsvps: RsvpItem[];
    gifts: GiftItem[];
  } | null>(null);

  const [activeTab, setActiveTab] = useState<'rsvp' | 'gifts'>('rsvp');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json) {
          setData(json);
        }
      })
      .catch((e) => console.error(e))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const tabs = [
    { key: 'rsvp' as const, label: `Lista de Convidados & RSVP (${data?.rsvps.length ?? 0})` },
    { key: 'gifts' as const, label: `Ofertas de Lua de Mel (${data?.gifts.length ?? 0})` },
  ];

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#1D211C]/12">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#7E9062] font-medium block mb-1.5">
            Painel dos Noivos
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1D211C] tracking-[-0.02em] font-normal">
            Gestão do Casamento
          </h1>
          <p className="text-xs text-[#5F635B] mt-1 font-light">
            Acompanhe em tempo real as confirmações de presença e ofertas de lua de mel.
          </p>
        </div>

        <button
          onClick={fetchData}
          disabled={loading}
          className="btn-outline-editorial"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Atualizar Dados</span>
        </button>
      </div>

      {loading && !data ? (
        <div className="text-center py-20 text-[#5F635B] font-light">
          <div className="w-8 h-8 border-2 border-[#153B1D] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>A carregar dados da base de dados SQL...</span>
        </div>
      ) : data ? (
        <>
          {/* Summary Metric Panels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
            <div className="editorial-panel p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#5F635B] font-medium">
                  Convidados Confirmados
                </span>
                <Users className="w-4 h-4 text-[#7E9062]" />
              </div>
              <div className="font-serif text-4xl font-medium text-[#1D211C] mb-1">
                {data.stats.totalGuests}
              </div>
              <p className="text-xs text-[#5F635B] font-light">
                Em {data.stats.rsvpsCount} respostas de RSVP
              </p>
            </div>

            <div className="editorial-panel p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#5F635B] font-medium">
                  Dietas Especiais
                </span>
                <Utensils className="w-4 h-4 text-[#7E9062]" />
              </div>
              <div className="font-serif text-4xl font-medium text-[#1D211C] mb-1">
                {data.stats.veganCount + data.stats.vegetarianCount}
              </div>
              <p className="text-xs text-[#5F635B] font-light">
                {data.stats.veganCount} Vegan • {data.stats.vegetarianCount} Vegetariano
              </p>
            </div>

            <div className="editorial-panel p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#5F635B] font-medium">
                  Ofertas Lua de Mel
                </span>
                <Gift className="w-4 h-4 text-[#7E9062]" />
              </div>
              <div className="font-serif text-4xl font-medium text-[#153B1D] mb-1">
                {data.stats.totalGiftAmount.toFixed(0)} €
              </div>
              <p className="text-xs text-[#5F635B] font-light">
                {data.stats.giftsCount} experiências presenteadas
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap border-b border-[#1D211C]/12 mb-6 gap-6">
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative pb-3 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active ? 'text-[#153B1D]' : 'text-[#5F635B] hover:text-[#1D211C]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="admin-tab-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-px h-0.5 bg-[#153B1D]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* TAB 1: RSVP List */}
          {activeTab === 'rsvp' && (
            <div className="editorial-panel p-6 overflow-x-auto">
              {data.rsvps.length === 0 ? (
                <p className="text-center text-sm text-[#5F635B] py-10 font-light">
                  Ainda não existem respostas de RSVP registadas.
                </p>
              ) : (
                <table className="w-full text-left text-xs text-[#1D211C]">
                  <thead className="bg-[#F2EEE7] text-[#1D211C] uppercase tracking-wider border-b border-[#1D211C]/12">
                    <tr>
                      <th className="py-3 px-4">Responsável</th>
                      <th className="py-3 px-4">Contactos</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Convidados & Dieta</th>
                      <th className="py-3 px-4">Notas</th>
                      <th className="py-3 px-4">Data</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D211C]/10">
                    {data.rsvps.map((rsvp) => (
                      <tr key={rsvp.id} className="hover:bg-[#F2EEE7]/50">
                        <td className="py-3 px-4 font-medium text-[#1D211C]">
                          {rsvp.responsible_name || '—'}
                        </td>
                        <td className="py-3 px-4">
                          {rsvp.responsible_email || rsvp.responsible_phone ? (
                            <>
                              {rsvp.responsible_email && <div>{rsvp.responsible_email}</div>}
                              {rsvp.responsible_phone && (
                                <div className="text-[#5F635B] font-mono">{rsvp.responsible_phone}</div>
                              )}
                            </>
                          ) : (
                            <span className="text-[#8C9086]">—</span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-semibold text-center">
                          {rsvp.guest_count}
                        </td>
                        <td className="py-3 px-4 space-y-1">
                          {rsvp.guests.map((g, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <span>• {g.name}</span>
                              {(g.isVegan || g.isVegetarian) && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E4E9DC] text-[#153B1D] font-medium">
                                  {Boolean(g.isVegan) ? 'Vegan' : ''}
                                  {Boolean(g.isVegan) && Boolean(g.isVegetarian) ? ' / ' : ''}
                                  {Boolean(g.isVegetarian) ? 'Veg' : ''}
                                </span>
                              )}
                            </div>
                          ))}
                        </td>
                        <td className="py-3 px-4 max-w-xs truncate text-[#5F635B] italic">
                          {rsvp.notes || '—'}
                        </td>
                        <td className="py-3 px-4 text-[#8C9086] text-[11px]">
                          {new Date(rsvp.created_at).toLocaleDateString('pt-PT')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* TAB 2: Gifts List */}
          {activeTab === 'gifts' && (
            <div className="editorial-panel p-6 overflow-x-auto">
              {data.gifts.length === 0 ? (
                <p className="text-center text-sm text-[#5F635B] py-10 font-light">
                  Ainda não existem ofertas registadas.
                </p>
              ) : (
                <table className="w-full text-left text-xs text-[#1D211C]">
                  <thead className="bg-[#F2EEE7] text-[#1D211C] uppercase tracking-wider border-b border-[#1D211C]/12">
                    <tr>
                      <th className="py-3 px-4">Convidado</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Experiência Ofertada</th>
                      <th className="py-3 px-4">Valor</th>
                      <th className="py-3 px-4">Mensagem de Votos</th>
                      <th className="py-3 px-4">Data</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D211C]/10">
                    {data.gifts.map((gift) => (
                      <tr key={gift.id} className="hover:bg-[#F2EEE7]/50">
                        <td className="py-3 px-4 font-medium text-[#1D211C]">
                          {gift.giver_name}
                        </td>
                        <td className="py-3 px-4 font-mono text-[#5F635B]">
                          {gift.giver_email}
                        </td>
                        <td className="py-3 px-4 font-medium">
                          {gift.experience_title}
                        </td>
                        <td className="py-3 px-4 font-serif text-base font-medium text-[#153B1D]">
                          {gift.amount} €
                        </td>
                        <td className="py-3 px-4 italic text-[#5F635B] max-w-sm">
                          {gift.message || '—'}
                        </td>
                        <td className="py-3 px-4 text-[#8C9086] text-[11px]">
                          {new Date(gift.created_at).toLocaleDateString('pt-PT')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-20 text-red-700 text-sm">
          Erro ao carregar dados do servidor.
        </div>
      )}
    </div>
  );
}
