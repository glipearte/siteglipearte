import React from 'react';
import { PRICING_DATA, SOCIAL_LINKS } from '../constants';
import { Reveal, FadeIn } from '../components/Animation';
import { Check } from 'lucide-react';

const Catalog = () => {
  return (
    <div className="pt-32 pb-20 bg-light">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">Nossos Kits e Preços</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Confira nossas opções pré-montadas ou customize seu pacote. Todos os valores são para locação no sistema Pegue e Monte.
          </p>
        </div>

        <div className="space-y-20">
          {PRICING_DATA.map((category, index) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
               <Reveal width="100%">
                 <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-gray-200 pb-4">
                   <div>
                     <h2 className="text-3xl font-bold text-primary">{category.title}</h2>
                     {category.description && <p className="text-gray-500 mt-2">{category.description}</p>}
                   </div>
                   {category.note && <span className="text-sm font-semibold text-orange-500 bg-orange-50 px-3 py-1 rounded-full mt-2 md:mt-0">{category.note}</span>}
                 </div>
               </Reveal>

               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {category.options.map((option, optIndex) => (
                   <FadeIn key={optIndex} delay={0.1 * optIndex} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                      <div className="flex justify-between items-start mb-6">
                        <h3 className="text-xl font-bold text-dark">{option.name}</h3>
                        <div className="text-right">
                          <span className="block text-2xl font-bold text-secondary">
                            R$ {option.price.toFixed(2).replace('.', ',')}
                          </span>
                          {option.note && <span className="text-xs text-gray-400">{option.note}</span>}
                        </div>
                      </div>

                      {option.items && (
                        <ul className="space-y-3 mb-8 flex-grow">
                          {option.items.map((item, i) => (
                            <li key={i} className="flex items-start text-sm text-gray-600">
                              <Check size={16} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      <a 
                        href={`${SOCIAL_LINKS[0].url}?text=Olá! Gostaria de reservar o ${category.title} - ${option.name}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full block text-center bg-gray-50 hover:bg-primary hover:text-white text-dark font-medium py-3 rounded-lg transition-colors"
                      >
                        Reservar Agora
                      </a>
                   </FadeIn>
                 ))}
               </div>

               {category.extras && (
                 <div className="mt-8 bg-white p-6 rounded-xl border border-gray-100">
                   <h4 className="font-bold text-dark mb-4">Adicionais Opcionais:</h4>
                   <div className="flex flex-wrap gap-4">
                     {category.extras.map((extra, idx) => (
                       <div key={idx} className="flex items-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                         <span className="text-gray-700 mr-2">{extra.name}</span>
                         <span className="font-bold text-secondary">R$ {extra.price.toFixed(2).replace('.', ',')}</span>
                       </div>
                     ))}
                   </div>
                 </div>
               )}

               {category.disclaimer && (
                 <p className="mt-4 text-xs text-gray-400 italic text-right">* {category.disclaimer}</p>
               )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Catalog;