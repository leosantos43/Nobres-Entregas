import React from 'react';
import { COMPANY_INFO, WHATSAPP_DEFAULT_MESSAGE } from '../constants';
import { ArrowRight, MessageSquare, ShieldCheck, Zap, Truck, CheckCircle2, Clock } from 'lucide-react';

export const Hero: React.FC = () => {
  const openWhatsApp = (msgExtra?: string) => {
    const message = msgExtra 
      ? `Olá! Gostaria de solicitar uma coleta para a operação de ${msgExtra}.`
      : WHATSAPP_DEFAULT_MESSAGE;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="inicio" className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-white overflow-hidden min-h-[92vh] flex items-center">
      {/* Background Abstract Tech Route Lines & Glow Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#0A8FF2]/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-[#11D8F5]/10 rounded-full blur-3xl animate-pulse-glow" />
        
        {/* Subtle SVG Grid & Logistics Route Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-15 text-[#0A8FF2]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heroGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
          
          {/* Animated SVG Route lines across hero */}
          <path d="M -100 200 Q 300 100 800 350 T 1800 200" fill="none" stroke="#006EDB" strokeWidth="2" className="animate-dash-route" />
          <path d="M -50 500 Q 400 300 900 600 T 1700 400" fill="none" stroke="#11D8F5" strokeWidth="2" className="animate-dash-route" style={{ animationDuration: '4s' }} />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#0A8FF2]/10 to-[#11D8F5]/20 border border-[#0A8FF2]/20 mb-6 text-xs sm:text-sm font-semibold text-[#006EDB]">
              <span className="flex h-2 w-2 rounded-full bg-[#0A8FF2] relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#11D8F5] opacity-75"></span>
              </span>
              <span>Líder em Entregas Flex na Grande São Paulo</span>
              <span className="hidden sm:inline-block text-slate-300">|</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-slate-600 font-normal">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                Coletas Diárias
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1F2937] tracking-tight leading-[1.12] mb-6">
              A logística que <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#0A8FF2] via-[#006EDB] to-[#11D8F5] bg-clip-text text-transparent">
                impulsiona o crescimento
              </span>{' '}
              do seu e-commerce.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-8">
              Especialistas em entregas Flex para <strong className="text-slate-800 font-semibold">Mercado Livre</strong>, <strong className="text-slate-800 font-semibold">Shopee</strong> e <strong className="text-slate-800 font-semibold">Magalu</strong>. 
              Oferecemos soluções logísticas inteligentes para empresas que precisam entregar com rapidez, segurança e eficiência em toda Grande São Paulo.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={() => openWhatsApp()}
                className="group relative overflow-hidden bg-gradient-to-r from-[#0A8FF2] via-[#006EDB] to-[#0A8FF2] text-white font-bold text-base px-7 py-4 rounded-xl shadow-xl shadow-[#0A8FF2]/25 hover:shadow-2xl hover:shadow-[#0A8FF2]/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
              >
                <Truck className="w-5 h-5 text-[#11D8F5] group-hover:translate-x-1 transition-transform" />
                <span>Solicitar Coleta</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => openWhatsApp()}
                className="group bg-white border-2 border-slate-200 hover:border-[#0A8FF2] text-slate-700 hover:text-[#006EDB] font-bold text-base px-7 py-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 text-emerald-500 fill-emerald-500/20 group-hover:scale-110 transition-transform" />
                <span>Falar no WhatsApp</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-slate-100 w-full flex flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Coletas no Belenzinho & SP</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#006EDB]" />
                <span>Carga 100% Monitorada</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive High-Tech Logistics Dashboard Graphic */}
          <div className="lg:col-span-5 relative">
            
            {/* Outer Glow Card Container */}
            <div className="relative rounded-3xl p-1 bg-gradient-to-br from-[#0A8FF2]/30 via-white to-[#11D8F5]/30 shadow-2xl shadow-[#006EDB]/15">
              
              {/* Inner Clean Light UI Card */}
              <div className="bg-white text-slate-800 rounded-[22px] p-6 sm:p-7 overflow-hidden relative border border-slate-200/80 shadow-xl">
                {/* Logistics Operational Guarantees */}
                <div className="space-y-3.5 mb-6">
                  <div className="flex items-start gap-3 p-3.5 bg-[#F5F7FA] rounded-xl border border-slate-200/60">
                    <div className="w-9 h-9 rounded-lg bg-[#006EDB]/10 text-[#006EDB] flex items-center justify-center font-bold flex-shrink-0">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Coleta Agilizada em SP</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Ponto estratégico no Belenzinho para rápido envio aos hubs.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 bg-[#F5F7FA] rounded-xl border border-slate-200/60">
                    <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold flex-shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Coletas Diárias e Pontuais</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Coletas organizadas para garantir o selo de reputação do seu e-commerce.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 bg-[#F5F7FA] rounded-xl border border-slate-200/60">
                    <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold flex-shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">SLA de Reputação Máxima</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Suporte direto com equipe dedicada durante toda a operação.</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Stats inside Hero graphic */}
                <div className="flex items-center justify-between pt-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      99%
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 text-[11px]">SLA no Mesmo Dia</div>
                      <div className="text-[9px] text-slate-500">Desempenho garantido</div>
                    </div>
                  </div>

                  <button
                    onClick={() => openWhatsApp('Operação Flex')}
                    className="bg-[#006EDB] hover:bg-[#0A8FF2] text-white font-bold px-3.5 py-2 rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md shadow-[#006EDB]/20"
                  >
                    <span>Cotar Flex</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

              </div>
            </div>

            {/* Floating Glass Badges */}
            <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 z-20">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">+25 Mil Entregas/Dia</div>
                <div className="text-[11px] text-slate-500">Capacidade operacional contínua</div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 bg-[#006EDB] text-white p-3 rounded-2xl shadow-xl z-20 animate-float-slow">
              <Zap className="w-5 h-5 text-[#11D8F5]" />
              <div className="text-xs font-bold">Coletas Diárias em SP</div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
