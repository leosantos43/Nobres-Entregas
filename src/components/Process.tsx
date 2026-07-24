import React from 'react';
import { PROCESS_STEPS } from '../constants';
import { MessageSquare, PackageCheck, Boxes, Route, Truck, FileCheck, ArrowRight, CheckCircle } from 'lucide-react';

export const Process: React.FC = () => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-6 h-6 text-[#0A8FF2]" />;
      case 'PackageCheck': return <PackageCheck className="w-6 h-6 text-amber-500" />;
      case 'Boxes': return <Boxes className="w-6 h-6 text-purple-500" />;
      case 'Route': return <Route className="w-6 h-6 text-cyan-500" />;
      case 'Truck': return <Truck className="w-6 h-6 text-[#006EDB]" />;
      case 'FileCheck': return <FileCheck className="w-6 h-6 text-emerald-500" />;
      default: return <CheckCircle className="w-6 h-6 text-[#006EDB]" />;
    }
  };

  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-[#F5F7FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            FLUXO OPERACIONAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Como funciona nossa operação
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Um processo otimizado do início ao fim, garantindo pontualidade e previsibilidade para o seu e-commerce.
          </p>
        </div>

        {/* TIMELINE STEPS (Horizontal Desktop / Vertical Mobile) */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-[#0A8FF2] via-[#006EDB] to-[#11D8F5] -translate-y-8 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="group bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Step Number Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#006EDB]/10 transition-all duration-300">
                      {getStepIcon(step.icon)}
                    </div>
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0A8FF2] to-[#006EDB] text-white text-xs font-extrabold flex items-center justify-center shadow-md">
                      0{step.step}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#1F2937] mb-2 group-hover:text-[#006EDB] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-[#006EDB]">
                  <span>PASSO {step.step} DE 6</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
