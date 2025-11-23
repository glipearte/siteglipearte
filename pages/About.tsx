import React from 'react';
import { Reveal } from '../components/Animation';

const About = () => {
  return (
    <div className="pt-32 pb-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="h-64 bg-primary relative">
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200"
              alt="Background"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <h1 className="text-5xl font-serif font-bold text-white">Quem Somos</h1>
            </div>
          </div>
          
          <div className="p-12 space-y-8">
            <Reveal>
              <h2 className="text-2xl font-bold text-dark mb-4">A Glipearte</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Somos apaixonados por festas e acreditamos que cada celebração deve ser única. 
                A Glipearte nasceu com a missão de facilitar a vida de quem ama festejar, 
                trazendo sofisticação e praticidade através do sistema de locação Pegue e Monte.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <h2 className="text-2xl font-bold text-dark mb-4">Nossa Missão</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Proporcionar kits de decoração de alta qualidade, com peças selecionadas e tendências atuais, 
                permitindo que nossos clientes realizem seus sonhos de forma acessível e prática.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-primary mt-8">
                <p className="italic text-gray-700 font-serif text-xl">
                  "Festas incríveis começam aqui."
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;