import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Inventario', href: '#inventory' },
    { name: 'Consignación', href: '#consignation' },
    { name: 'Contacto', href: '#contact' },
    { name: 'Reseñas', href: '#trust' }
  ];

  const handleNavClick = (href) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-black/90 backdrop-blur-md py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Logo size="default" />
              <div>
                <div className="text-xl font-bold text-white">Alcaza</div>
                <div className="text-xs text-gray-300">Automotores</div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-gray-300 hover:text-orange-500 font-medium transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Contact Info & CTA */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Phone className="w-4 h-4 text-orange-500" />
                  <span className="font-medium text-gray-300">(351) 424-6890</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span className="text-gray-400 hidden xl:inline">Esquiú 1500</span>
                </div>
              </div>
              
              <button 
                onClick={() => handleNavClick('#contact')}
                className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition-colors"
              >
                Contacto
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-700 bg-black/95 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="space-y-3">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className="block w-full text-left px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-orange-500 rounded-lg font-medium transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
                
                <div className="border-t border-gray-700 pt-4 mt-4">
                  <div className="space-y-3 px-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Phone className="w-4 h-4" />
                      <span>(351) 424-6890</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>Fray Mamerto Esquiú 1500, Córdoba</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleNavClick('#contact')}
                    className="w-full mt-4 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition-colors"
                  >
                    Contacto
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20"></div>
    </>
  );
};

export default Navigation;
