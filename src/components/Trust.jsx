import React from 'react';
import { Star, Quote, CheckCircle, Shield, Award, Users } from 'lucide-react';

const Trust = () => {
  const testimonials = [
    {
      id: 1,
      name: 'María González',
      rating: 5,
      comment: 'Excelente atención, me ayudaron a encontrar el auto perfecto para mi familia. Muy profesionales y transparentes en todo el proceso.',
      date: 'Hace 2 semanas',
      verified: true
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      rating: 5,
      comment: 'Compré mi primera camioneta con ellos y la experiencia fue increíble. El financiamiento fue aprobado rápidamente y sin complicaciones.',
      date: 'Hace 1 mes',
      verified: true
    },
    {
      id: 3,
      name: 'Ana Martínez',
      rating: 5,
      comment: 'Servicio de primera, el vehículo estaba en perfectas condiciones tal como lo describieron. Totalmente recomendados.',
      date: 'Hace 3 semanas',
      verified: true
    }
  ];

  const trustStats = [
    {
      icon: <Star className="w-8 h-8" />,
      value: '4.6',
      label: 'Calificación Google',
      sublabel: 'Más de 1700 reseñas'
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: '5000+',
      label: 'Clientes satisfechos',
      sublabel: 'En toda Córdoba'
    },
    {
      icon: <Award className="w-8 h-8" />,
      value: '25+',
      label: 'Años de experiencia',
      sublabel: 'En el mercado automotor'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      value: '100%',
      label: 'Garantía legal',
      sublabel: 'En todos nuestros vehículos'
    }
  ];

  const benefits = [
    'Inspección técnica completa',
    'Garantía de motor y caja',
    'Documentación al día',
    'Financiación propia',
    'Seguro integral opcional',
    'Servicio post-venta'
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            La Confianza de Nuestros Clientes
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Más de 25 años dedicados a la venta de vehículos con la mejor reputación de Córdoba
          </p>
        </div>

        {/* Trust Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {trustStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100/20 rounded-full mb-4 text-orange-500">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-orange-500 mb-1">{stat.value}</div>
              <div className="text-lg font-semibold text-white mb-1">{stat.label}</div>
              <div className="text-sm text-gray-400">{stat.sublabel}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-white mb-12">
            Lo que dicen nuestros clientes
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-800 rounded-2xl p-6 relative border border-gray-700">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-orange-500/30" />
                
                <div className="flex items-center gap-1 mb-3">
                  {renderStars(testimonial.rating)}
                </div>
                
                <p className="text-gray-300 mb-4 relative z-10">
                  "{testimonial.comment}"
                </p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.date}</div>
                  </div>
                  {testimonial.verified && (
                    <div className="flex items-center gap-1 text-green-500">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs">Verificado</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-6">
              Por qué elegir Alcaza Automotores
            </h3>
            <p className="text-orange-100 text-lg">
              Te ofrecemos seguridad y tranquilidad en cada compra
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-orange-200 flex-shrink-0" />
                <span className="text-white">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition-colors">
            Ver todas nuestras reseñas
          </button>
        </div>
      </div>
    </section>
  );
};

export default Trust;
