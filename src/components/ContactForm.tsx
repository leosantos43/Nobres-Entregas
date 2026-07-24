import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { COMPANY_INFO } from '../constants';
import { Send, CheckCircle2, PhoneCall, Mail, MapPin, Building2, User, MessageSquare, AlertCircle, Truck } from 'lucide-react';

// Zod Schema
const contactSchema = z.object({
  nome: z.string().min(2, "Informe seu nome completo."),
  empresa: z.string().min(2, "Informe o nome da sua empresa/loja."),
  telefone: z.string().min(10, "Informe um telefone/WhatsApp válido com DDD."),
  email: z.string().email("Informe um e-mail válido."),
  mensagem: z.string().min(5, "Digite uma breve mensagem com sua dúvida ou volume."),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    // Send payload to WhatsApp or store locally
    const formattedMsg = `*SOLICITAÇÃO DE CONTATO NO SITE*\n\n` +
      `• *Nome:* ${data.nome}\n` +
      `• *Empresa:* ${data.empresa}\n` +
      `• *Telefone:* ${data.telefone}\n` +
      `• *E-mail:* ${data.email}\n` +
      `• *Mensagem:* ${data.mensagem}`;

    const encoded = encodeURIComponent(formattedMsg);
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');

    setIsSubmitted(true);
    reset();
  };

  return (
    <section id="contato" className="py-20 md:py-28 bg-[#F5F7FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#006EDB] bg-[#006EDB]/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            ATENDIMENTO COMERCIAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1F2937] tracking-tight mt-3 mb-4">
            Fale com a Nobres Entregas Flex
          </h2>
          <p className="text-slate-600 text-base">
            Preencha os dados abaixo para receber uma proposta personalizada para a logística do seu e-commerce.
          </p>
        </div>

        {/* 2-COLUMN FORM & INFO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200/80">
              <h3 className="text-xl font-bold text-[#1F2937] mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#006EDB]" />
                <span>Canais Oficiais</span>
              </h3>

              <div className="space-y-6">
                
                {/* Endereço */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#006EDB]/10 text-[#006EDB] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Endereço Principal</h4>
                    <p className="text-sm font-semibold text-[#1F2937] mt-0.5">{COMPANY_INFO.address}</p>
                    <p className="text-xs text-slate-500">Ponto estratégico no Belenzinho para coleta agilizada.</p>
                  </div>
                </div>

                {/* Telefone & WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telefone & WhatsApp</h4>
                    <p className="text-sm font-semibold text-[#1F2937] mt-0.5">{COMPANY_INFO.phone}</p>
                    <p className="text-xs text-slate-500">Atendimento comercial de Segunda a Sábado.</p>
                  </div>
                </div>

                {/* E-mail */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">E-mail Comercial</h4>
                    <p className="text-sm font-semibold text-[#1F2937] mt-0.5">{COMPANY_INFO.email}</p>
                    <p className="text-xs text-slate-500">Respondemos em até 1 hora em horário comercial.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* SLA Guarantee Box */}
            <div className="bg-gradient-to-br from-[#006EDB] to-[#0A8FF2] text-white p-6 rounded-3xl shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-[#11D8F5]" />
              </div>
              <div>
                <h4 className="text-sm font-bold">Atendimento Imediato</h4>
                <p className="text-xs text-blue-100 mt-0.5">Sua mensagem direciona você instantaneamente para um consultor sênior em logística Flex.</p>
              </div>
            </div>

          </div>

          {/* RIGHT: React Hook Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-slate-200/80">
            
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[#1F2937]">Solicitação Enviada!</h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm">
                  Sua mensagem foi formatada e aberta no seu WhatsApp Comercial. Nossa equipe iniciará seu atendimento imediatamente.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-[#006EDB] text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow-md hover:bg-[#0A8FF2] transition-colors cursor-pointer"
                >
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <h3 className="text-xl font-bold text-[#1F2937] mb-2">Preencha seus Dados:</h3>

                {/* Nome */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Seu Nome Completo *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="Ex: Carlos Silva"
                      {...register("nome")}
                      className={`w-full bg-[#F5F7FA] border rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 ${
                        errors.nome ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-[#006EDB]'
                      }`}
                    />
                  </div>
                  {errors.nome && (
                    <p className="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.nome.message}
                    </p>
                  )}
                </div>

                {/* Empresa & Telefone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Nome da Sua Loja / Empresa *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        placeholder="Ex: Modas SP E-commerce"
                        {...register("empresa")}
                        className={`w-full bg-[#F5F7FA] border rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 ${
                          errors.empresa ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-[#006EDB]'
                        }`}
                      />
                    </div>
                    {errors.empresa && (
                      <p className="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.empresa.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Telefone / WhatsApp *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        placeholder="(11) 96098-6975"
                        {...register("telefone")}
                        className={`w-full bg-[#F5F7FA] border rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 ${
                          errors.telefone ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-[#006EDB]'
                        }`}
                      />
                    </div>
                    {errors.telefone && (
                      <p className="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.telefone.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* E-mail */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Seu E-mail Corporativo *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      placeholder="contato@sualoja.com.br"
                      {...register("email")}
                      className={`w-full bg-[#F5F7FA] border rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 ${
                        errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-[#006EDB]'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Mensagem */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Mensagem / Volume Diário Estimado *
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3.5 pointer-events-none text-slate-400">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Conte-nos sobre o seu bairro de coleta e quantos pacotes costuma enviar por dia..."
                      {...register("mensagem")}
                      className={`w-full bg-[#F5F7FA] border rounded-xl pl-10 pr-4 py-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 ${
                        errors.mensagem ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:ring-[#006EDB]'
                      }`}
                    />
                  </div>
                  {errors.mensagem && (
                    <p className="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.mensagem.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-[#0A8FF2] via-[#006EDB] to-[#0A8FF2] text-white font-bold py-4 rounded-xl shadow-lg shadow-[#006EDB]/25 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-base cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-5 h-5 text-[#11D8F5]" />
                  <span>Solicitar Contato do Especialista</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
