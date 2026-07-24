import React, { useState } from 'react';
import { FAQ_ITEMS, COMPANY_INFO } from '../constants';
import { ChevronDown, HelpCircle, MessageSquare, ArrowRight } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default open first item

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const openWhatsApp = () => {
    const encoded = encodeURIComponent("Olá! Tenho uma dúvida sobre a operação da Nobres Entregas Flex que gostaria de esclarecer com um consultor.");
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            TIRA-DÚVIDAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-600 text-base">
            Esclareça as principais dúvidas sobre nossos serviços logísticos e operação Flex na Grande São Paulo.
          </p>
        </div>

        {/* ACCORDION CONTAINER */}
        <div className="space-y-4 mb-12">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-gradient-to-r from-[#0A8FF2]/5 to-transparent border-[#0A8FF2] shadow-md'
                    : 'bg-[#F5F7FA] border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isOpen ? 'bg-[#006EDB] text-white' : 'bg-slate-200 text-slate-700'
                    }`}>
                      Q{index + 1}
                    </div>
                    <span className="text-base sm:text-lg font-bold text-[#1F2937]">
                      {item.question}
                    </span>
                  </div>

                  <div className={`p-2 rounded-full transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#006EDB] text-white' : 'bg-slate-200 text-slate-600'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-200/40 animate-in fade-in slide-in-from-top-2 duration-200">
                    <p className="pt-2">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ WhatsApp Support Box */}
        <div className="bg-[#F5F7FA] rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#1F2937]">Ficou com alguma outra dúvida?</h4>
              <p className="text-xs sm:text-sm text-slate-600">Nossa equipe comercial está pronta para atender sua loja imediatamente.</p>
            </div>
          </div>

          <button
            onClick={openWhatsApp}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap cursor-pointer"
          >
            <span>Falar com Consultor</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
