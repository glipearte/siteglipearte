import React from 'react';
import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react';
import { BRAND_NAME, PAYMENT_METHODS, SOCIAL_LINKS } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Socials */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary">{BRAND_NAME}</h3>
            <p className="text-gray-500 max-w-xs">
              Transformando seus momentos especiais em memórias inesquecíveis com nosso sistema prático de Pegue e Monte.
            </p>
            <div className="flex space-x-4 pt-2">
              {SOCIAL_LINKS.map((social) => {
                 let Icon = Phone; // default
                 if (social.icon === 'instagram') Icon = Instagram;
                 if (social.icon === 'facebook') Icon = Facebook;
                 
                 return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-gray-100 p-3 rounded-full text-gray-600 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <Icon size={20} />
                  </a>
                 );
              })}
            </div>
          </div>

          {/* Quick Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-dark">Contato</h4>
            <div className="space-y-2 text-gray-600">
               <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-primary" />
                  <span>(85) 98685-3750</span>
               </div>
               <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-primary" />
                  <span>contato@glipearte.com.br</span>
               </div>
               <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-primary mt-1" />
                  <span>Fortaleza, CE</span>
               </div>
            </div>
          </div>

          {/* Payments */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-dark">Formas de Pagamento</h4>
            <div className="flex flex-wrap gap-2">
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="px-3 py-1 bg-gray-50 border border-gray-200 rounded text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com carinho.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;