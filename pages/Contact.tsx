import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { Reveal } from '../components/Animation';
import { SOCIAL_LINKS } from '../constants';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <Reveal>
            <h1 className="text-4xl font-serif font-bold text-dark mb-6">Fale Conosco</h1>
            <p className="text-gray-600 mb-10 text-lg">
              Estamos prontos para atender você. Tire suas dúvidas, solicite orçamentos personalizados ou agende uma visita à nossa loja.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-dark text-lg">WhatsApp / Telefone</h3>
                  <a href={SOCIAL_LINKS[0].url} className="text-gray-600 hover:text-primary transition-colors block mt-1">
                    (85) 98685-3750
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-dark text-lg">E-mail</h3>
                  <p className="text-gray-600 mt-1">contato@glipearte.com.br</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-dark text-lg">Localização</h3>
                  <p className="text-gray-600 mt-1">Fortaleza, Ceará</p>
                  <p className="text-sm text-gray-400 mt-1">Retirada em nossa loja física</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
               <h4 className="font-bold text-dark mb-4">Siga-nos</h4>
               <div className="flex gap-4">
                 {SOCIAL_LINKS.map(link => (
                   <a 
                    key={link.name}
                    href={link.url} 
                    target="_blank"
                    className="bg-gray-100 hover:bg-primary hover:text-white px-6 py-2 rounded-full transition-all text-sm font-medium"
                    rel="noreferrer"
                   >
                     {link.name}
                   </a>
                 ))}
               </div>
            </div>
          </Reveal>

          {/* Form Side */}
          <Reveal delay={0.2}>
            <div className="bg-light p-8 rounded-3xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-dark mb-6">Envie uma mensagem</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Seu Nome</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Maria da Silva" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="(85) 99999-9999" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Gostaria de saber mais sobre o Kit Ouro..."></textarea>
                </div>
                <button className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-md hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                  Enviar Mensagem <Send size={18} />
                </button>
              </form>
            </div>
          </Reveal>

        </div>
      </div>
    </div>
  );
};

export default Contact;