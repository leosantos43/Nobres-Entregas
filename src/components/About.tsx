import React from 'react';
import { COMPANY_INFO, WHATSAPP_DEFAULT_MESSAGE } from '../constants';
import { ShieldCheck, Cpu, Building2, Package, ArrowRight, Warehouse, Route, CheckCircle, Truck } from 'lucide-react';

export const About: React.FC = () => {
  const openWhatsApp = () => {
    const encoded = encodeURIComponent("Olá! Li sobre a história da Nobres Entregas Flex e gostaria de conversar sobre uma parceria logística.");
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="empresa" className="py-20 md:py-28 bg-[#F5F7FA] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#0A8FF2]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#11D8F5]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Modern Graphic Illustration of Logistics Sorting Hub */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl bg-white p-6 sm:p-8 shadow-xl border border-slate-200/80 overflow-hidden">
              
              {/* Header Badge */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#006EDB] text-white flex items-center justify-center font-bold">
                    <Warehouse className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Centro de Coletas & Triagem</h4>
                    <p className="text-xs text-slate-500">Belenzinho • São Paulo / SP</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Operação Ativa
                </span>
              </div>

              {/* Graphic Flow Nodes */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200/60 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#0A8FF2]/10 text-[#006EDB]">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">1. Coleta e Entrada de Cargas</h5>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Frota qualificada realiza a coleta no seu endereço com contagem e conferência agilizada.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200/60 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">2. Triagem Digital & Roteirização</h5>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Sistemas inteligentes distribuem os pacotes por microrregiões para maximizar o SLA de entrega.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200/60 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#006EDB] text-white">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">3. Expedição & Last Mile</h5>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Entregadores credenciados realizam o despacho final garantindo 100% de sucesso nas plataformas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Metric */}
              <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4 text-center">
                <div className="bg-[#0A8FF2]/5 p-3 rounded-xl border border-[#0A8FF2]/10">
                  <span className="block text-xl font-extrabold text-[#006EDB]">99.8%</span>
                  <span className="text-[11px] text-slate-600 font-medium">SLA de Pontualidade</span>
                </div>
                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                  <span className="block text-xl font-extrabold text-emerald-600">zero</span>
                  <span className="text-[11px] text-slate-600 font-medium">Burocracia na Parceria</span>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Copywriting */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#006EDB]/10 text-[#006EDB] text-xs font-bold uppercase tracking-wider mb-4">
              <Building2 className="w-4 h-4" />
              <span>QUEM SOMOS • NOBRES ENTREGAS FLEX</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1F2937] tracking-tight leading-tight mb-6">
              Conectando seu e-commerce ao sucesso.
            </h2>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
              <p>
                A <strong className="text-[#1F2937]">Nobres Entregas Flex</strong> nasceu com o propósito de transformar a logística urbana em um diferencial competitivo para empresas que dependem de agilidade, eficiência e confiança.
              </p>
              <p>
                Especializada em operações de entregas Flex para <strong className="text-[#006EDB]">Mercado Livre</strong>, <strong className="text-orange-600">Shopee</strong> e <strong className="text-[#0A8FF2]">Magalu</strong>, nossa missão é conectar empresas aos seus clientes por meio de uma logística inteligente, organizada e preparada para atender grandes volumes.
              </p>
              <p>
                Investimos constantemente em tecnologia, planejamento operacional e melhoria contínua para oferecer um serviço ágil, seguro e altamente eficiente.
              </p>
              <p>
                Hoje atendemos empresas de diversos segmentos do comércio eletrônico, proporcionando uma operação logística preparada para acompanhar o crescimento acelerado de nossos parceiros.
              </p>
              <p className="font-semibold text-[#006EDB] text-base sm:text-lg pt-2 border-l-4 border-[#0A8FF2] pl-4 italic">
                “Mais do que realizar entregas, ajudamos empresas a crescerem através de uma logística confiável.”
              </p>
            </div>

            <button
              onClick={openWhatsApp}
              className="bg-[#006EDB] hover:bg-[#0A8FF2] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-[#006EDB]/20 transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <span>Conhecer Nossas Condições</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};
