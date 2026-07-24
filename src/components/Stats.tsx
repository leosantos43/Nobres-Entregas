import React, { useState, useEffect, useRef } from 'react';
import { Truck, ShoppingBag, ShieldCheck, MapPin } from 'lucide-react';

export const Stats: React.FC = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [deliveriesCount, setDeliveriesCount] = useState(0);
  const [ecommerceCount, setEcommerceCount] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  // Animated counter effect
  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setDeliveriesCount(Math.floor(25000 * Math.min(progress, 1)));
      setEcommerceCount(Math.floor(100 * Math.min(progress, 1)));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [hasAnimated]);

  return (
    <section ref={statsRef} className="relative py-10 bg-white border-y border-slate-200/60 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Entregas Diárias */}
          <div className="group bg-[#F5F7FA] hover:bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#0A8FF2]/10 text-[#006EDB] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#006EDB] group-hover:text-white transition-all duration-300">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">VOLUME DIÁRIO</span>
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mb-1">
              {deliveriesCount.toLocaleString('pt-BR')}+
            </div>
            <p className="text-sm font-semibold text-slate-700">Entregas realizadas diariamente</p>
            <p className="text-xs text-slate-500 mt-1">Capacidade operacional contínua e escalável em SP.</p>
          </div>

          {/* Card 2: Foco E-commerce */}
          <div className="group bg-[#F5F7FA] hover:bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">DEDICAÇÃO</span>
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mb-1">
              {ecommerceCount}%
            </div>
            <p className="text-sm font-semibold text-slate-700">Foco em E-commerce</p>
            <p className="text-xs text-slate-500 mt-1">Especialização completa no ecossistema de vendas digitais.</p>
          </div>

          {/* Card 3: Especialistas Marketplaces */}
          <div className="group bg-[#F5F7FA] hover:bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">EXPERTISE</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] tracking-tight mb-1">
              Especialistas
            </div>
            <p className="text-sm font-semibold text-slate-700">Mercado Livre Flex, Shopee & Magalu</p>
            <p className="text-xs text-slate-500 mt-1">Conformidade total com SLAs de corte das plataformas.</p>
          </div>

          {/* Card 4: Cobertura */}
          <div className="group bg-[#F5F7FA] hover:bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#11D8F5] group-hover:text-slate-900 transition-all duration-300">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">ABRANGÊNCIA</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#1F2937] tracking-tight mb-1">
              Grande SP
            </div>
            <p className="text-sm font-semibold text-slate-700">Cobertura logística integrada</p>
            <p className="text-xs text-slate-500 mt-1">Capital, ABC, Guarulhos, Osasco e região metropolitana.</p>
          </div>

        </div>
      </div>
    </section>
  );
};
