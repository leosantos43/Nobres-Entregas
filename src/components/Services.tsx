import React, { useState } from 'react';
import { SERVICES_DATA, COMPANY_INFO, WHATSAPP_DEFAULT_MESSAGE } from '../constants';
import { PackageCheck, ShoppingBag, Store, TrendingUp, CalendarClock, Navigation, CheckCircle2, ArrowRight, Truck, Sparkles, X } from 'lucide-react';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<typeof SERVICES_DATA[0] | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'PackageCheck': return <PackageCheck className="w-7 h-7 text-amber-500" />;
      case 'ShoppingBag': return <ShoppingBag className="w-7 h-7 text-orange-500" />;
      case 'Store': return <Store className="w-7 h-7 text-[#0A8FF2]" />;
      case 'TrendingUp': return <TrendingUp className="w-7 h-7 text-cyan-500" />;
      case 'CalendarClock': return <CalendarClock className="w-7 h-7 text-emerald-500" />;
      case 'Navigation': return <Navigation className="w-7 h-7 text-indigo-500" />;
      default: return <Truck className="w-7 h-7 text-[#006EDB]" />;
    }
  };

  const openWhatsAppForService = (serviceTitle: string) => {
    const message = `Olá! Tenho interesse no serviço de *${serviceTitle}* da Nobres Entregas Flex. Gostaria de receber uma proposta de coleta e cotação.`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="servicos" className="py-20 md:py-28 bg-[#F5F7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            NOSSAS SOLUÇÕES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Soluções logísticas para o seu e-commerce
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Operações especializadas para atender empresas que buscam rapidez, eficiência e segurança em suas entregas na Grande SP.
          </p>
        </div>

        {/* 4 SERVICES CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-3xl p-7 border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0A8FF2]/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#006EDB]/10 transition-all duration-300">
                    {getServiceIcon(service.icon)}
                  </div>

                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${service.badgeColor}`}>
                    {service.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-[#1F2937] mb-3 group-hover:text-[#006EDB] transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Service Highlights */}
                <div className="space-y-2 mb-8 border-t border-slate-100 pt-4">
                  {service.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                <button
                  onClick={() => openWhatsAppForService(service.title)}
                  className="w-full bg-[#006EDB] hover:bg-[#0A8FF2] text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-xs cursor-pointer"
                >
                  <Truck className="w-4 h-4 text-[#11D8F5]" />
                  <span>Solicitar Coleta</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setSelectedService(service)}
                  className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer text-xs font-semibold"
                  title="Mais detalhes"
                >
                  <Sparkles className="w-4 h-4 text-[#006EDB]" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* SERVICE DETAIL MODAL */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#006EDB]/10 flex items-center justify-center">
                {getServiceIcon(selectedService.icon)}
              </div>
              <div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${selectedService.badgeColor}`}>
                  {selectedService.badge}
                </span>
                <h3 className="text-xl font-bold text-[#1F2937]">{selectedService.title}</h3>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {selectedService.description}
            </p>

            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
              Diferenciais Operacionais Deste Serviço:
            </h4>

            <div className="space-y-2 mb-6 bg-[#F5F7FA] p-4 rounded-xl border border-slate-200/60">
              {selectedService.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  openWhatsAppForService(selectedService.title);
                  setSelectedService(null);
                }}
                className="w-full bg-[#006EDB] hover:bg-[#0A8FF2] text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <span>Solicitar Proposta no WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
