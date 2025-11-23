import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { BRAND_NAME, NAV_ITEMS, SOCIAL_LINKS } from '../constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-primary text-white p-2 rounded-full group-hover:bg-secondary transition-colors">
              <ShoppingBag size={24} />
            </div>
            <span className={`text-2xl font-serif font-bold tracking-wide ${scrolled ? 'text-dark' : 'text-dark md:text-dark'}`}>
              {BRAND_NAME}
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium uppercase tracking-wider hover:text-primary transition-colors ${
                  location.pathname === item.path ? 'text-primary font-bold' : 'text-gray-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SOCIAL_LINKS[0].url}
              target="_blank"
              rel="noreferrer"
              className="bg-primary hover:bg-secondary text-white px-5 py-2 rounded-full font-medium transition-colors duration-300 shadow-lg"
            >
              Agendar Agora
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col items-center justify-center space-y-8 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '0', height: '100vh' }}
      >
         <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-dark focus:outline-none"
            >
              <X size={32} />
        </button>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`text-2xl font-serif font-medium ${
              location.pathname === item.path ? 'text-primary' : 'text-dark'
            }`}
          >
            {item.label}
          </Link>
        ))}
        <a
          href={SOCIAL_LINKS[0].url}
          target="_blank"
          rel="noreferrer"
          className="mt-8 bg-secondary text-white px-8 py-3 rounded-full text-lg font-bold shadow-xl"
        >
          Falar no WhatsApp
        </a>
      </div>
    </nav>
  );
};

export default Navbar;