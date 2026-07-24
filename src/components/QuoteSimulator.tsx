import React, { useState } from 'react';
import { COMPANY_INFO } from '../constants';
import { Calculator, Truck, Clock, ShieldCheck, ArrowRight, Zap, CheckCircle2, Sparkles } from 'lucide-react';

export const QuoteSimulator: React.FC = () => {
  const [marketplace, setMarketplace] = useState('Mercado Livre Flex');
  const [region, setRegion] = useState('Belenzinho / Zona Leste');
  const [volume, setVolume] = useState('50 a 150 pacotes/dia');
  const [cutoffTime, setCutoffTime] = useState('Tarde (até 14h)');

  const handleSubmitSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Olá! Fiz uma simulação de coleta no site da Nobres Entregas Flex:\n\n` +
      `• *Marketplace:* ${marketplace}\n` +
      `• *Região de Coleta:* ${region}\n` +
      `• *Volume Diário:* ${volume}\n` +
      `• *Horário Desejado:* ${cutoffTime}\n\n` +
      `Gostaria de validar essa operação e receber a proposta comercial.`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#F5F7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            SIMULADOR OPERACIONAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Simule sua Operação de Coleta Flex
          </h2>
          <p className="text-slate-600 text-base">
            Selecione o perfil do seu e-commerce para visualizar o plano de atendimento e solicitar a coleta com nossa equipe.
          </p>
        </div>

        {/* SIMULATOR CARD */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200/80 relative overflow-hidden">
          
          <form onSubmit={handleSubmitSimulation} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            {/* LEFT INPUT CONTROLS */}
            <div className="space-y-5">
              
              {/* Marketplace Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  1. Canal / Marketplace Principal:
                </label>
                <select
                  value={marketplace}
                  onChange={(e) => setMarketplace(e.target.value)}
                  className="w-full bg-[#F5F7FA] border border-slate-300 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006EDB]"
                >
                  <option value="Mercado Livre Flex">Mercado Livre Flex</option>
                  <option value="Shopee Express & Flex">Shopee Express & Flex</option>
                  <option value="Magalu Marketplace">Magalu Marketplace</option>
                  <option value="Multicanal / Site Próprio">Multicanal / Site Próprio / VTEX</option>
                </select>
              </div>

              {/* Region Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  2. Região da Sua Loja / Estoque em SP:
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full bg-[#F5F7FA] border border-slate-300 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006EDB]"
                >
                  <option value="Belenzinho / Zona Leste">Belenzinho / Tatuapé / Mooca (Próximo HQ)</option>
                  <option value="Capital - Centro / Paulista / Sul">Capital - Centro / Paulista / Z. Sul</option>
                  <option value="ABC Paulista">ABC Paulista (Santo André, S. Bernardo, S. Caetano)</option>
                  <option value="Guarulhos & Aeroporto">Guarulhos & Região</option>
                  <option value="Osasco & Carapicuíba">Osasco & Carapicuíba</option>
                  <option value="Barueri & Alphaville">Barueri & Alphaville</option>
                  <option value="Zona Norte">Zona Norte (Santana, Vila Maria)</option>
                  <option value="Zona Oeste">Zona Oeste (Pinheiros, Lapa)</option>
                </select>
              </div>

              {/* Volume Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  3. Volume Diário Estimado de Pacotes:
                </label>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full bg-[#F5F7FA] border border-slate-300 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006EDB]"
                >
                  <option value="10 a 50 pacotes/dia">10 a 50 pacotes/dia (Lojista Inicial)</option>
                  <option value="50 a 150 pacotes/dia">50 a 150 pacotes/dia (Médio Volume)</option>
                  <option value="150 a 500 pacotes/dia">150 a 500 pacotes/dia (Grande Porte)</option>
                  <option value="500+ pacotes/dia">Acima de 500 pacotes/dia (Alta Escala)</option>
                </select>
              </div>

              {/* Cutoff Window Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  4. Horário Preferencial de Coleta:
                </label>
                <select
                  value={cutoffTime}
                  onChange={(e) => setCutoffTime(e.target.value)}
                  className="w-full bg-[#F5F7FA] border border-slate-300 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#006EDB]"
                >
                  <option value="Manhã (09h às 12h)">Manhã (09h às 12h)</option>
                  <option value="Tarde (até 14h)">Tarde (até 14h) - Ideal para Corte Flex</option>
                  <option value="Final da Tarde (15h às 17h)">Final da Tarde (15h às 17h)</option>
                </select>
              </div>

            </div>

            {/* RIGHT ESTIMATE SUMMARY & ACTION */}
            <div className="bg-[#1F2937] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-slate-800 shadow-inner">
              
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-700">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#11D8F5]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      RESULTADO DA SIMULAÇÃO
                    </span>
                  </div>
                  <span className="text-[10px] bg-emerald-900 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-700">
                    SLA ATIVO
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Garantia de Entrega:</span>
                    <span className="text-lg font-bold text-[#11D8F5]">Mesmo Dia (Same Day)</span>
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Modalidade Recomendada:</span>
                    <span className="text-sm font-semibold text-white">Coleta Recorrente Dedicada</span>
                  </div>

                  <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Roteirização Inteligente:</span>
                      <span className="font-bold text-emerald-400">Ativa</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Suporte em Picos de Venda:</span>
                      <span className="font-bold text-emerald-400">Garantido</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0A8FF2] hover:bg-[#006EDB] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#0A8FF2]/25 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <Truck className="w-5 h-5 text-[#11D8F5]" />
                <span>Solicitar Coleta no WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </form>

        </div>

      </div>
    </section>
  );
};
