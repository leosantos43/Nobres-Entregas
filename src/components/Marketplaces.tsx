import React from 'react';
import { COMPANY_INFO } from '../constants';
import { CheckCircle2, ArrowRight, ShieldCheck, Zap, Truck, Star } from 'lucide-react';

export const Marketplaces: React.FC = () => {
  const openWhatsApp = (mktName: string) => {
    const encoded = encodeURIComponent(`Olá! Gostaria de uma cotação especial de entregas Flex para minhas vendas no ${mktName}.`);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            INTEGRAÇÃO COM PLATAFORMAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Especialistas nos principais marketplaces
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Nossa operação foi desenhada sob medida para atender as exigências de tempo, qualidade e reputação das maiores plataformas de comércio eletrônico do Brasil.
          </p>
        </div>

        {/* 3 MARKETPLACE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Mercado Livre Flex Card */}
          <div className="group bg-gradient-to-b from-amber-500/5 via-white to-amber-500/10 rounded-3xl p-8 border-2 border-amber-300/60 hover:border-amber-400 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
            <div>
              {/* Marketplace Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 bg-amber-400 text-slate-950 font-black px-4 py-2 rounded-xl shadow-sm text-sm tracking-tight">
                  <Star className="w-4 h-4 fill-slate-950" />
                  <span>Mercado Livre Flex</span>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-300">
                  Líder de Vendas
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                Operação Flex de Alta Performance
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Atendemos o horário de corte do Mercado Livre com coleta diária no seu galpão e garantia de medalha Flex no seu perfil de vendedor.
              </p>

              <div className="space-y-2.5 mb-8 bg-white p-4 rounded-xl border border-amber-200/60">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Conformidade total com horário de corte</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Suporte a grandes volumes e dias de pico</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Confirmação rápida e sem atrasos</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => openWhatsApp('Mercado Livre Flex')}
              className="w-full bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-white font-bold py-3.5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <span>Cotar Operação Meli Flex</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Shopee Card */}
          <div className="group bg-gradient-to-b from-orange-500/5 via-white to-orange-500/10 rounded-3xl p-8 border-2 border-orange-300/60 hover:border-orange-400 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
            <div>
              {/* Marketplace Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 bg-orange-500 text-white font-black px-4 py-2 rounded-xl shadow-sm text-sm tracking-tight">
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Shopee</span>
                </div>
                <span className="text-xs font-bold text-orange-800 bg-orange-100 px-2.5 py-1 rounded-full border border-orange-300">
                  Express & Flex
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                Logística Agilizada Shopee
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Estrutura preparada para absorver picos de campanhas promocionais como 9.9, 11.11, com entregas velocíssimas para o consumidor final.
              </p>

              <div className="space-y-2.5 mb-8 bg-white p-4 rounded-xl border border-orange-200/60">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Roteirização inteligente por bairro</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Baixo índice de falha na primeira tentativa</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Equipe dedicada na triagem de volumes</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => openWhatsApp('Shopee')}
              className="w-full bg-slate-950 hover:bg-orange-500 hover:text-white text-white font-bold py-3.5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <span>Cotar Operação Shopee</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Magalu Card */}
          <div className="group bg-gradient-to-b from-[#0A8FF2]/5 via-white to-[#006EDB]/10 rounded-3xl p-8 border-2 border-blue-300/60 hover:border-[#006EDB] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
            <div>
              {/* Marketplace Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 bg-[#0A8FF2] text-white font-black px-4 py-2 rounded-xl shadow-sm text-sm tracking-tight">
                  <Truck className="w-4 h-4" />
                  <span>Magalu Marketplace</span>
                </div>
                <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2.5 py-1 rounded-full border border-blue-300">
                  Qualidade Garantida
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                Distribuição Eficiente Magalu
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Entrega confiável e com cuidado extremo no manuseio para manter índices elevados de avaliação na plataforma Luiza.
              </p>

              <div className="space-y-2.5 mb-8 bg-white p-4 rounded-xl border border-blue-200/60">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Check-in e registro operacional seguro</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Atendimento consultivo e próximo ao seller</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Coleta sob medida para o seu estoque</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => openWhatsApp('Magalu Marketplace')}
              className="w-full bg-[#006EDB] hover:bg-[#0A8FF2] text-white font-bold py-3.5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <span>Cotar Operação Magalu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
