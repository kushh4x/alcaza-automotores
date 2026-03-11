import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Car, Shield, Award } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Nuestros vehículos', href: '#inventory' },
    { name: 'Servicios', href: '#services' },
    { name: 'Financiación', href: '#financing' },
    { name: 'Sobre nosotros', href: '#about' },
    { name: 'Contacto', href: '#contact' }
  ];

  const services = [
    { name: 'Vehículos seminuevos', href: '#' },
    { name: 'Consignación', href: '#' },
    { name: 'Financiación propia', href: '#' },
    { name: 'Garantía extendida', href: '#' },
    { name: 'Seguro automotor', href: '#' },
    { name: 'Gestoría', href: '#' }
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
    { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'YouTube' }
  ];

  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5" />,
      text: 'Fray Mamerto Esquiú 1500, Barrio Pueyrredón, Córdoba'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      text: '(351) 424-6890'
    },
    {
      icon: <Mail className="w-5 h-5" />,
      text: 'ventas@alcazaautomotores.com'
    },
    {
      icon: <Clock className="w-5 h-5" />,
      text: 'Lunes a Viernes: 8:30 a 18:30 | Sábados: 9:00 a 13:00'
    }
  ];

  return (
    <footer className="bg-black text-white border-t border-gray-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-orange-500 mb-2">Alcaza</h3>
              <p className="text-gray-400 text-sm">Automotores</p>
            </div>
            
            <p className="text-gray-400 mb-6 leading-relaxed">
              Con más de 25 años de experiencia, somos tu mejor opción para comprar o vender tu vehículo en Córdoba. Confianza, seguridad y los mejores precios del mercado.
            </p>

            {/* Trust Badges */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Award className="w-4 h-4 text-orange-500" />
                <span className="text-gray-300">25+ años de experiencia</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-4 h-4 text-orange-500" />
                <span className="text-gray-300">Garantía legal en todos los vehículos</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Car className="w-4 h-4 text-orange-500" />
                <span className="text-gray-300">5000+ clientes satisfechos</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href}
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contacto</h4>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 text-orange-500 mt-0.5">
                    {info.icon}
                  </div>
                  <span className="text-gray-400 text-sm leading-relaxed">
                    {info.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-3 text-white">Seguinos</h5>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href || '#'}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {currentYear} Alcaza Automotores. Todos los derechos reservados.
            </div>
            
            <div className="text-orange-500 text-sm font-semibold">
              Creado por GM Web Dev
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#privacy" className="text-gray-400 hover:text-orange-500 transition-colors">
                Política de privacidad
              </a>
              <a href="#terms" className="text-gray-400 hover:text-orange-500 transition-colors">
                Términos y condiciones
              </a>
              <a href="#consumer" className="text-gray-400 hover:text-orange-500 transition-colors">
                Defensa del consumidor
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <a 
        href="https://wa.me/5493514246890?text=Hola%20Alcaza%20Automotores,%20estoy%20interesado%20en%20un%20vehículo"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 z-50"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </footer>
  );
};

export default Footer;
