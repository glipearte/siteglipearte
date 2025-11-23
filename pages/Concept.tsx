import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { Reveal } from '../components/Animation';

const Concept = () => {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Reveal width="100%">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-6">
              O Conceito <span className="text-primary">Pegue e Monte</span>
            </h1>
            <p className="text-lg text-gray-600">
              Economia e praticidade. Você aluga peças profissionais e monta sua festa do seu jeito, 
              com a qualidade Glipearte e um custo muito mais acessível.
            </p>
          </Reveal>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
             <div className="absolute inset-0 bg-secondary rounded-2xl transform rotate-3 opacity-10"></div>
             <img 
               src="https://images.unsplash.com/photo-1530103862676-de3c9da59af7?auto=format&fit=crop&q=80&w=800&h=600" 
               alt="Processo Pegue e Monte" 
               className="rounded-2xl shadow-xl relative z-10 w-full object-cover"
             />
          </div>
          <div className="space-y-8">
            {[
              { title: "1. Escolha", desc: "Navegue pelo nosso catálogo e escolha o kit ou peças avulsas que combinam com seu tema." },
              { title: "2. Agende", desc: "Entre em contato pelo WhatsApp para verificar a disponibilidade e reservar sua data." },
              { title: "3. Retire", desc: "Busque as peças em nossa loja no dia combinado. Tudo estará higienizado e embalado." },
              { title: "4. Monte & Devolva", desc: "Use sua criatividade para montar! Após a festa, devolva as peças conforme recebeu." }
            ].map((step, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-dark">{step.title}</h3>
                    <p className="text-gray-500 mt-1">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Rules/Alerts */}
        <div className="bg-orange-50 rounded-2xl p-8 md:p-12 border border-orange-100">
          <div className="flex items-start gap-4">
            <AlertCircle className="text-orange-500 flex-shrink-0 mt-1" size={32} />
            <div>
              <h3 className="text-2xl font-bold text-dark mb-4">Informações Importantes</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-secondary" />
                  O cliente é responsável pela retirada, montagem e devolução das peças.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-secondary" />
                  As peças devem ser devolvidas limpas e nas mesmas condições de retirada.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-secondary" />
                  Cobramos taxa de reposição em caso de avarias, quebras ou perda de itens.
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-secondary" />
                  Não fornecemos serviço de frete ou montador neste modelo.
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Concept;