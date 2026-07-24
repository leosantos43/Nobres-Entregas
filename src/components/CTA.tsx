import React from 'react';
import { COMPANY_INFO, WHATSAPP_DEFAULT_MESSAGE } from '../constants';
import { ArrowRight, MessageSquare, Truck, ShieldCheck, Zap } from 'lucide-react';

export const CTA: React.FC = () => {
  const openWhatsApp = () => {
    const encoded = encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-r from-[#006EDB] via-[#0A8FF2] to-[#006EDB] text-white">
      {/* Background Abstract Glow Circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#11D8F5]/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse-glow" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold mb-6">
          <Zap className="w-4 h-4 text-[#11D8F5]" />
          <span>Atendimento Imediato para Grande São Paulo</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-6">
          Pronto para acelerar a logística <br className="hidden sm:inline" />
          do seu e-commerce?
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed mb-10">
          Conte com uma equipe especializada para cuidar das entregas da sua empresa com rapidez, organização e eficiência extrema na Grande São Paulo.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={openWhatsApp}
            className="w-full sm:w-auto bg-white text-[#006EDB] hover:bg-slate-100 font-extrabold text-base px-8 py-4 rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
          >
            <Truck className="w-5 h-5 text-[#0A8FF2]" />
            <span>Solicitar Coleta</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={openWhatsApp}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-base px-8 py-4 rounded-xl shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 fill-white/20" />
            <span>Falar no WhatsApp</span>
          </button>
        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-8 text-xs sm:text-sm font-medium text-blue-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#11D8F5]" />
            <span>Sem Taxa de Adesão</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#11D8F5]" />
            <span>Atendimento Personalizado</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#11D8F5]" />
            <span>Controle Roteirizado</span>
          </div>
        </div>

      </div>
    </section>
  );
};
