
import React from 'react';
import { CheckCircle2, Star, Zap, ShieldCheck, Mail, Smartphone, ArrowRight, Download, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

const ThankYou: React.FC = () => {
  return (
    <section className="min-h-screen pt-40 pb-32 bg-zinc-950 px-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center space-y-16 relative z-10">
        
        {/* Header de Sucesso */}
        <div className="space-y-6 animate-fade-in-up">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-accent blur-3xl opacity-20 animate-pulse" />
              <div className="relative w-32 h-32 bg-zinc-900 rounded-full flex items-center justify-center border border-accent/30 shadow-[0_0_50px_rgba(74,222,128,0.15)]">
                <CheckCircle2 className="w-16 h-16 text-accent" />
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h1 className="text-5xl md:text-8xl font-black text-white font-display uppercase tracking-tighter italic leading-none">
              ACESSO <span className="text-accent">LIBERADO.</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto italic font-black uppercase tracking-tighter">
              BEM-VINDO AO <span className="text-white underline decoration-primary/40 underline-offset-4">1%</span>. SEU PROTOCOLO ESSENCIAL ESTÁ A CAMINHO.
            </p>
          </div>
        </div>

        {/* Card de Informação Importante */}
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl space-y-6 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-primary font-black text-xs uppercase tracking-widest italic">
            <Lock className="w-4 h-4" /> Transação Segura via Cakto
          </div>
          <p className="text-sm text-zinc-300 font-medium italic">
            A cobrança aparecerá na sua fatura como <span className="text-white font-black">CAKTO*FORCAPROIBIDA</span> ou similar. 
            O conteúdo é entregue instantaneamente.
          </p>
        </div>

        {/* Grid de Próximos Passos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem] space-y-6 hover:border-primary/40 transition-all group relative overflow-hidden h-full flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
              <Mail className="w-20 h-20 text-white" />
            </div>
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto border border-primary/20 group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7 text-primary" />
            </div>
            <div className="space-y-2 flex-grow">
              <h3 className="text-lg font-black text-white uppercase italic tracking-tighter">PASSO 01</h3>
              <p className="text-[11px] text-zinc-500 leading-tight font-black uppercase tracking-widest italic">
                Verifique sua Caixa de Entrada (e Spam). O link para download do eBook foi enviado agora.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem] space-y-6 hover:border-accent/40 transition-all group relative overflow-hidden h-full flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
              <Download className="w-20 h-20 text-white" />
            </div>
            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto border border-accent/20 group-hover:scale-110 transition-transform">
              <Download className="w-7 h-7 text-accent" />
            </div>
            <div className="space-y-2 flex-grow">
              <h3 className="text-lg font-black text-white uppercase italic tracking-tighter">PASSO 02</h3>
              <p className="text-[11px] text-zinc-500 leading-tight font-black uppercase tracking-widest italic">
                Baixe o PDF no seu dispositivo. Recomendamos o uso de um leitor que permita anotações.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900 border border-white/5 p-10 rounded-[2.5rem] space-y-6 hover:border-secondary/40 transition-all group relative overflow-hidden h-full flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
              <Zap className="w-20 h-20 text-white" />
            </div>
            <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto border border-secondary/20 group-hover:scale-110 transition-transform">
              <Zap className="w-7 h-7 text-secondary" />
            </div>
            <div className="space-y-2 flex-grow">
              <h3 className="text-lg font-black text-white uppercase italic tracking-tighter">PASSO 03</h3>
              <p className="text-[11px] text-zinc-500 leading-tight font-black uppercase tracking-widest italic">
                Comece pelo Capítulo de Segurança. Ele é a base para qualquer protocolo de sucesso.
              </p>
            </div>
          </div>
        </div>

        {/* CTA de Finalização / Suporte */}
        <div className="pt-12 space-y-8">
          <div className="inline-flex items-center gap-4 text-muted-foreground/40">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">SUPORTE PRIORITÁRIO ATIVO</span>
          </div>
          
          <p className="text-xs text-zinc-500 uppercase tracking-widest font-black italic">
            Dúvidas no acesso? Entre em contato: <br />
            <span className="text-white">suporte@forcaproibida.com.br</span>
          </p>

          <div className="flex justify-center pt-8">
            <button 
              onClick={() => window.location.href = '/'}
              className="flex items-center gap-2 text-zinc-600 hover:text-white transition-all text-xs font-black uppercase tracking-widest italic group"
            >
              Voltar para a Página Principal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ThankYou;
