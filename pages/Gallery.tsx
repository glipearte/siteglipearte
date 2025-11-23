import React from 'react';
import { FadeIn } from '../components/Animation';

// Creating placeholder images since we don't have the real files yet
const IMAGES = [
  "https://images.unsplash.com/photo-1464349153912-6a423a30ef71?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1530103862676-de3c9da59af7?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&q=80&w=800"
];

const Gallery = () => {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-dark">Nossos Eventos</h1>
          <p className="text-gray-500 mt-2">Um pouco da magia que ajudamos a criar.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMAGES.map((src, index) => (
            <FadeIn key={index} delay={index * 0.1} className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer">
              <img 
                src={src} 
                alt={`Evento ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase border border-white px-4 py-2">Ver Detalhes</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;