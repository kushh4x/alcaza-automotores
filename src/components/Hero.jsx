import React from 'react';

const Hero = () => {

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Auto premium deportivo azul"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-center">
        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Tu próximo auto está en
          <span className="block text-orange-500">Alcaza Automotores</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto">
          Confianza y trayectoria en la venta de vehículos seminuevos en Córdoba
        </p>

        {/* Trust Badges */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
          <div className="text-white text-center">
            <div className="text-2xl md:text-3xl font-bold text-orange-500">25+</div>
            <div className="text-xs md:text-sm opacity-90">Años de experiencia</div>
          </div>
          <div className="text-white text-center">
            <div className="text-2xl md:text-3xl font-bold text-orange-500">5000+</div>
            <div className="text-xs md:text-sm opacity-90">Autos vendidos</div>
          </div>
          <div className="text-white text-center">
            <div className="text-2xl md:text-3xl font-bold text-orange-500">100%</div>
            <div className="text-xs md:text-sm opacity-90">Garantía legal</div>
          </div>
          <div className="text-white text-center">
            <div className="text-2xl md:text-3xl font-bold text-orange-500">24hs</div>
            <div className="text-xs md:text-sm opacity-90">Aprobación crediticia</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
