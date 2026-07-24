import React from 'react';
import { FEATURES_DATA } from '../constants';
import { BrainCircuit, Activity, Headphones, Clock, BarChart3, Lock, UserCheck, Truck, Smartphone, CheckCircle2, Sparkles } from 'lucide-react';

export const Features: React.FC = () => {
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'BrainCircuit': return <BrainCircuit className="w-6 h-6 text-[#0A8FF2]" />;
      case 'Activity': return <Activity className="w-6 h-6 text-emerald-500" />;
      case 'Headphones': return <Headphones className="w-6 h-6 text-indigo-500" />;
      case 'Clock': return <Clock className="w-6 h-6 text-amber-500" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-purple-500" />;
      case 'Lock': return <Lock className="w-6 h-6 text-[#006EDB]" />;
      case 'UserCheck': return <UserCheck className="w-6 h-6 text-cyan-500" />;
      case 'Truck': return <Truck className="w-6 h-6 text-orange-500" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-teal-500" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-emerald-600" />;
      default: return <Sparkles className="w-6 h-6 text-[#0A8FF2]" />;
    }
  };

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            NOSSO DIFERENCIAL OPERACIONAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Por que escolher a Nobres Entregas Flex?
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Nossa operação foi desenvolvida para atender empresas que precisam de uma logística moderna, eficiente e altamente escalável.
          </p>
        </div>

        {/* 10 CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {FEATURES_DATA.map((feat, idx) => (
            <div
              key={idx}
              className="group bg-[#F5F7FA] hover:bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-[#0A8FF2] transition-all duration-300">
                  {getFeatureIcon(feat.icon)}
                </div>

                <h3 className="text-base font-bold text-[#1F2937] mb-2 group-hover:text-[#006EDB] transition-colors leading-snug">
                  {feat.title}
                </h3>

                <p className="text-slate-600 text-xs leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[10px] font-bold text-slate-400">
                <span>DIFERENCIAL #{idx + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0A8FF2] group-hover:scale-150 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
