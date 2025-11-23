import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Package, Truck, Heart, CalendarCheck } from 'lucide-react';
import { Reveal, FadeIn } from '../components/Animation';
import { TAGLINE } from '../constants';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-light overflow-hidden pt-20">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-green-100 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <Reveal>
              <span className="inline-block py-1 px-3 bg-blue-50 text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-2">
                Pegue e Monte
              </span>
            </Reveal>
            <Reveal delay={0.3}>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-dark leading-tight">
                Crie memórias <span className="text-primary">Incríveis</span>
              </h1>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                {TAGLINE} Alugue kits completos para sua festa de forma prática e econômica. Você retira, monta e se diverte!
              </p>
            </Reveal>
            <Reveal delay={0.5}>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/catalogo"
                  className="px-8 py-4 bg-primary text-white font-bold rounded-full shadow-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2 group"
                >
                  Ver Catálogo <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/conceito"
                  className="px-8 py-4 bg-white text-dark font-bold rounded-full border border-gray-200 hover:border-primary hover:text-primary transition-all flex items-center justify-center"
                >
                  Como Funciona
                </Link>
              </div>
            </Reveal>
          </div>
          
          <FadeIn delay={0.6} className="relative hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1519225421980-715cb0202128?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="Festa Decorada" 
              className="rounded-2xl shadow-2xl z-10 relative object-cover h-[600px] w-full"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl z-20 max-w-xs">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Destaque</p>
              <h4 className="text-xl font-serif font-bold text-dark">Kit Ouro</h4>
              <p className="text-primary font-bold mt-2">A partir de R$ 350,00</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-secondary font-bold text-sm tracking-wider uppercase">Por que escolher a Glipearte?</span>
              <h2 className="text-4xl font-serif font-bold text-dark mt-2">Simplicidade e Elegância</h2>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
               {[
                 { icon: Package, title: "Kits Completos", desc: "Tudo que você precisa em um só pacote." },
                 { icon: Truck, title: "Retirada Fácil", desc: "Retire em nossa loja no horário agendado." },
                 { icon: Heart, title: "Peças Exclusivas", desc: "Itens selecionados com carinho e qualidade." },
                 { icon: CalendarCheck, title: "Sem Stress", desc: "Garantia de que sua festa será linda." }
               ].map((feature, idx) => (
                 <FadeIn key={idx} delay={0.2 * idx} className="p-6 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300 text-center group">
                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-6 text-primary group-hover:scale-110 transition-transform">
                      <feature.icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                 </FadeIn>
               ))}
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
           <Reveal width="100%">
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Pronto para montar sua festa?</h2>
             <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
               Confira nossos kits e faça um orçamento sem compromisso pelo WhatsApp.
             </p>
             <a 
               href="/catalogo" 
               className="inline-block bg-white text-primary px-10 py-4 rounded-full font-bold shadow-lg hover:bg-secondary hover:text-white transition-all transform hover:-translate-y-1"
             >
               Escolher meu Kit
             </a>
           </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Home;