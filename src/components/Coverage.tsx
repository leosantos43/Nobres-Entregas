import React from 'react';
import { COVERAGE_LOCATIONS, COMPANY_INFO } from '../constants';
import { MapPin, Clock, Building, Warehouse, Plane, Building2, ArrowRight } from 'lucide-react';

export const Coverage: React.FC = () => {
  const getLocationIcon = (iconName: string) => {
    switch (iconName) {
      case 'Warehouse': return <Warehouse className="w-5 h-5 text-amber-500" />;
      case 'Plane': return <Plane className="w-5 h-5 text-[#0A8FF2]" />;
      case 'Building': return <Building className="w-5 h-5 text-indigo-500" />;
      case 'Building2': return <Building2 className="w-5 h-5 text-emerald-500" />;
      default: return <MapPin className="w-5 h-5 text-[#006EDB]" />;
    }
  };

  const openWhatsAppForRegion = (regionName: string) => {
    const encoded = encodeURIComponent(`Olá! Gostaria de consultar o horário de coleta Flex para a região de *${regionName}*.`);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="cobertura" className="py-20 md:py-28 bg-[#F5F7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            ABRANGÊNCIA GEOGRÁFICA
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Atendemos toda a Grande São Paulo
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Nossa estrutura logística está preparada para atender empresas localizadas em toda a Grande São Paulo, oferecendo rapidez, organização e eficiência nas operações de coleta e entrega.
          </p>
        </div>

        {/* REGION CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COVERAGE_LOCATIONS.map((loc) => {
            const isHQ = loc.id === 'sp-belenzinho';
            return (
              <div
                key={loc.id}
                className={`bg-white rounded-3xl p-6 shadow-lg border transition-all duration-300 flex flex-col justify-between ${
                  isHQ
                    ? 'border-[#006EDB] ring-2 ring-[#006EDB]/20 shadow-xl'
                    : 'border-slate-200/80 hover:border-slate-300 hover:shadow-xl'
                }`}
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#006EDB]/10 flex items-center justify-center flex-shrink-0">
                      {getLocationIcon(loc.icon)}
                    </div>
                    {isHQ ? (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-900 bg-amber-400 px-3 py-1 rounded-full shadow-sm">
                        MATRIZ / HUB SP
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#006EDB] bg-[#006EDB]/10 px-2.5 py-0.5 rounded-full">
                        COLETA DIÁRIA
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#1F2937] mb-2">{loc.name}</h3>

                  <div className="p-3.5 rounded-xl bg-[#F5F7FA] border border-slate-200/60 mb-4">
                    <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Principais Bairros Atendidos:
                    </span>
                    <p className="text-xs font-medium text-slate-700 leading-relaxed">
                      {loc.subregions}
                    </p>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-900 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs font-bold">Entrega:</span>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-700">
                      {loc.sla}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => openWhatsAppForRegion(loc.name)}
                  className="w-full bg-[#F5F7FA] hover:bg-[#006EDB] text-[#006EDB] hover:text-white font-bold py-3 rounded-xl border border-slate-200/80 hover:border-[#006EDB] transition-all duration-200 flex items-center justify-center gap-2 text-xs cursor-pointer group"
                >
                  <span>Consultar Coleta em {loc.name.split(' ')[0]}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
