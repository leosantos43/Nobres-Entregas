import React from 'react';
import { Target, Eye, Shield, Zap, Eye as EyeIcon, Cpu, Award, Users, Sparkles } from 'lucide-react';
import { VALUES_DATA } from '../constants';

export const MissionVisionValues: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className="w-6 h-6 text-[#0A8FF2]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-500" />;
      case 'Eye': return <EyeIcon className="w-6 h-6 text-emerald-500" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-indigo-500" />;
      case 'Award': return <Award className="w-6 h-6 text-[#006EDB]" />;
      case 'Users': return <Users className="w-6 h-6 text-purple-500" />;
      default: return <Sparkles className="w-6 h-6 text-[#0A8FF2]" />;
    }
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            NOSSO PROPÓSITO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Missão, Visão e Valores
          </h2>
          <p className="text-slate-600 text-base">
            Princípios sólidos que orientam nossa operação diária e garantem a melhor experiência em entregas Flex.
          </p>
        </div>

        {/* MISSION & VISION CARDS (2-Column Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Missão Card */}
          <div className="group bg-gradient-to-br from-white via-slate-50 to-[#0A8FF2]/5 p-8 rounded-3xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-md hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0A8FF2]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A8FF2] to-[#006EDB] text-white flex items-center justify-center mb-6 shadow-lg shadow-[#0A8FF2]/20 group-hover:scale-110 transition-transform duration-300">
              <Target className="w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#1F2937] mb-3 flex items-center gap-2">
              <span>Missão</span>
              <span className="w-2 h-2 rounded-full bg-[#0A8FF2]" />
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              Oferecer soluções logísticas rápidas, seguras e inteligentes para o comércio eletrônico, conectando empresas aos seus clientes através de uma operação eficiente, tecnologia e excelência no atendimento.
            </p>
          </div>

          {/* Visão Card */}
          <div className="group bg-gradient-to-br from-white via-slate-50 to-[#11D8F5]/10 p-8 rounded-3xl border border-slate-200/80 hover:border-[#11D8F5] shadow-md hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#11D8F5]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#006EDB] to-[#11D8F5] text-white flex items-center justify-center mb-6 shadow-lg shadow-[#006EDB]/20 group-hover:scale-110 transition-transform duration-300">
              <Eye className="w-7 h-7" />
            </div>

            <h3 className="text-2xl font-bold text-[#1F2937] mb-3 flex items-center gap-2">
              <span>Visão</span>
              <span className="w-2 h-2 rounded-full bg-[#11D8F5]" />
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              Ser reconhecida como uma das maiores referências em logística urbana e entregas Flex no Brasil, impulsionando o crescimento dos nossos clientes por meio da inovação, eficiência operacional e compromisso com resultados.
            </p>
          </div>

        </div>

        {/* VALORES GRID (6 Cards) */}
        <div>
          <h3 className="text-xl font-bold text-[#1F2937] text-center mb-8">
            Nossos Valores Fundamentais
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES_DATA.map((val, idx) => (
              <div
                key={idx}
                className="group bg-[#F5F7FA] hover:bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-[#0A8FF2] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {getIcon(val.icon)}
                  </div>

                  <h4 className="text-lg font-bold text-[#1F2937] mb-2 group-hover:text-[#006EDB] transition-colors">
                    {val.title}
                  </h4>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {val.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/40 flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span>VALOR #{idx + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A8FF2]" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
