import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Navigation } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
    interes: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario de contacto:', formData);
    alert('¡Gracias por contactarnos! Te responderemos a la brevedad.');
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Dirección',
      content: 'Fray Mamerto Esquiú 1500',
      subcontent: 'Barrio Pueyrredón, Córdoba'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Teléfono',
      content: '(351) 424-6890',
      subcontent: 'Lunes a viernes de 8:30 a 18:30'
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email',
      content: 'ventas@alcazaautomotores.com',
      subcontent: 'Respuesta en 24 horas'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Horarios',
      content: 'Lunes a Viernes: 8:30 a 18:30',
      subcontent: 'Sábados: 9:00 a 13:00',
      action: null
    }
  ];

  const intereses = [
    'Comprar un vehículo',
    'Vender mi vehículo',
    'Financiación',
    'Servicio post-venta',
    'Otra consulta'
  ];

  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Contactanos
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Estamos para ayudarte a encontrar el vehículo perfecto o vender el tuyo de forma segura
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card-dark rounded-2xl shadow-lg p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                  <Send className="w-5 h-5 text-white" />
                </div>
                Envianos tu consulta
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      Nombre completo
                    </label>
                    <input 
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
                      placeholder="Tu nombre"
                      value={formData.nombre}
                      onChange={(e) => handleInputChange('nombre', e.target.value)}
                      required
                    />
                  </div>

                  <div className="group">
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      Email
                    </label>
                    <input 
                      type="email"
                      className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      Teléfono
                    </label>
                    <input 
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
                      placeholder="(351) 123-4567"
                      value={formData.telefono}
                      onChange={(e) => handleInputChange('telefono', e.target.value)}
                      required
                    />
                  </div>

                  <div className="group">
                    <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      Motivo
                    </label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
                      value={formData.interes}
                      onChange={(e) => handleInputChange('interes', e.target.value)}
                      required
                    >
                      <option value="" className="bg-gray-800">Seleccionar motivo</option>
                      {intereses.map(interes => (
                        <option key={interes} value={interes} className="bg-gray-800">{interes}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    Mensaje
                  </label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm resize-none"
                    placeholder="Contanos más sobre lo que buscas..."
                    value={formData.mensaje}
                    onChange={(e) => handleInputChange('mensaje', e.target.value)}
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Enviar mensaje</span>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <div className="grid gap-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="card-dark rounded-xl p-4 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 text-orange-500 mt-0.5">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{info.title}</h4>
                      <p className="text-gray-400 text-sm">{info.content}</p>
                      {info.subcontent && (
                        <p className="text-gray-500 text-xs mt-1">{info.subcontent}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/5493514246890?text=Hola%20Alcaza%20Automotores,%20estoy%20interesado%20en%20un%20vehículo"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chatear por WhatsApp</span>
            </a>

            {/* Map */}
            <div className="card-dark rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-bold text-white">Ubicación</h4>
                <a 
                  href="https://maps.google.com/?q=Fray+Mamerto+Esquiú+1500+Córdoba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-500 hover:text-orange-400 font-medium text-sm flex items-center gap-1"
                >
                  <Navigation className="w-4 h-4" />
                  Abrir en Maps
                </a>
              </div>
              
              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3404.123456789!2d-64.181234!3d-31.412345!2m3!1f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDO4JzQ0LjQiTiA2NMKwMTAnNTAi!5e0!3m2!1sen!2sar!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación Alcaza Automotores"
                  className="w-full h-full"
                />
              </div>
              
              <div className="mt-3 p-3 bg-orange-600/10 rounded-lg">
                <p className="text-orange-300 text-xs">
                  <strong>Estacionamiento:</strong> Espacio disponible para clientes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
