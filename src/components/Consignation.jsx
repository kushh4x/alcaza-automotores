import React, { useState } from 'react';
import { Upload, Calendar, CheckCircle, ArrowRight, ArrowLeft, Camera, FileText, Shield, Megaphone, Handshake, Car } from 'lucide-react';

const Consignation = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Paso 1: Datos del auto
    marca: '',
    modelo: '',
    año: '',
    kilometraje: '',
    estado: '',
    
    // Paso 2: Fotos (simulado)
    fotos: [],
    
    // Paso 3: Contacto
    nombre: '',
    telefono: '',
    whatsapp: ''
  });

  const totalSteps = 3;

  const estados = ['Excelente', 'Muy Bueno', 'Bueno'];
  const marcas = ['Toyota', 'Ford', 'Chevrolet', 'Volkswagen', 'Honda', 'Nissan', 'Peugeot', 'Renault', 'Citroën', 'Audi', 'Suzuki', 'Seat'];

  const benefits = [
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: "Publicidad en portales líderes",
      description: "Tu vehículo publicado en los mejores sitios del mercado"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Gestoría propia",
      description: "Nos encargamos de toda la documentación"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Seguridad en el pago",
      description: "Transacciones seguras y garantizadas"
    },
    {
      icon: <Handshake className="w-6 h-6" />,
      title: "Exposición en salón",
      description: "Tu auto en nuestro local sobre Fray Mamerto Esquiú"
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado:', formData);
    alert('¡Gracias por confiar en Alcaza Automotores! Nos contactaremos a la brevedad.');
  };

  const renderStepIndicator = () => (
    <div className="flex justify-center mb-8">
      <div className="flex items-center space-x-4">
        {Array.from({ length: totalSteps }, (_, index) => (
          <React.Fragment key={index}>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
              currentStep > index + 1 
                ? 'bg-green-500 text-white' 
                : currentStep === index + 1 
                ? 'bg-orange-600 text-white' 
                : 'bg-gray-200 text-gray-600'
            }`}>
              {currentStep > index + 1 ? <CheckCircle className="w-5 h-5" /> : index + 1}
            </div>
            {index < totalSteps - 1 && (
              <div className={`w-12 h-1 transition-all ${
                currentStep > index + 1 ? 'bg-green-500' : 'bg-gray-200'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6 animate-fadeIn">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
          <Car className="w-5 h-5 text-white" />
        </div>
        Datos del vehículo
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Marca
          </label>
          <select 
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            value={formData.marca}
            onChange={(e) => handleInputChange('marca', e.target.value)}
            required
          >
            <option value="" className="bg-gray-800">Seleccionar marca</option>
            {marcas.map(marca => (
              <option key={marca} value={marca} className="bg-gray-800">{marca}</option>
            ))}
          </select>
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Modelo
          </label>
          <input 
            type="text"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            placeholder="Ej: Corolla, Ranger, etc."
            value={formData.modelo}
            onChange={(e) => handleInputChange('modelo', e.target.value)}
            required
          />
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Año
          </label>
          <input 
            type="number"
            min="2000"
            max="2024"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            placeholder="Ej: 2022"
            value={formData.año}
            onChange={(e) => handleInputChange('año', e.target.value)}
            required
          />
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Kilometraje
          </label>
          <input 
            type="number"
            min="0"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            placeholder="Ej: 45000"
            value={formData.kilometraje}
            onChange={(e) => handleInputChange('kilometraje', e.target.value)}
            required
          />
        </div>

        <div className="md:col-span-2 group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Estado general del vehículo
          </label>
          <select 
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            value={formData.estado}
            onChange={(e) => handleInputChange('estado', e.target.value)}
            required
          >
            <option value="" className="bg-gray-800">Seleccionar estado</option>
            {estados.map(estado => (
              <option key={estado} value={estado} className="bg-gray-800">{estado}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-fadeIn">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
          <Camera className="w-5 h-5 text-white" />
        </div>
        Fotos del vehículo
      </h3>
      
      <div className="border-2 border-dashed border-gray-600/50 rounded-2xl p-8 text-center hover:border-orange-500/50 transition-all duration-300 bg-gray-800/30 backdrop-blur-sm">
        <div className="w-16 h-16 bg-orange-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Upload className="w-8 h-8 text-orange-500" />
        </div>
        <h4 className="text-xl font-semibold text-white mb-3">
          Arrastrá y soltá las fotos aquí
        </h4>
        <p className="text-gray-400 mb-6">
          O hacé clic para seleccionar archivos
        </p>
        <button 
          type="button"
          className="px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25"
        >
          <Camera className="w-5 h-5 inline mr-2" />
          Seleccionar fotos
        </button>
        <p className="text-sm text-gray-500 mt-4">
          Formatos: JPG, PNG. Máximo 10MB por foto. Mínimo 5 fotos recomendadas.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-square bg-gray-800/50 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 group">
            <Camera className="w-8 h-8 text-gray-600 group-hover:text-orange-500 transition-colors" />
          </div>
        ))}
      </div>
      
      <div className="bg-orange-600/10 border border-orange-600/30 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-xs font-bold">!</span>
          </div>
          <div>
            <p className="text-orange-300 font-medium mb-1">Consejo profesional</p>
            <p className="text-gray-400 text-sm">
              Fotos de buena calidad aumentan las posibilidades de venta rápida. Incluye imágenes del exterior, interior, motor y kilometraje.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-fadeIn">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
          <Calendar className="w-5 h-5 text-white" />
        </div>
        Tus datos de contacto
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="md:col-span-2 group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Nombre completo
          </label>
          <input 
            type="text"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            placeholder="Ej: Juan Pérez"
            value={formData.nombre}
            onChange={(e) => handleInputChange('nombre', e.target.value)}
            required
          />
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            Teléfono
          </label>
          <input 
            type="tel"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            placeholder="Ej: 351 1234567"
            value={formData.telefono}
            onChange={(e) => handleInputChange('telefono', e.target.value)}
            required
          />
        </div>

        <div className="group">
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            WhatsApp (opcional)
          </label>
          <input 
            type="tel"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-600/50 text-white placeholder-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-300 group-hover:border-gray-500 backdrop-blur-sm"
            placeholder="Ej: 351 1234567"
            value={formData.whatsapp}
            onChange={(e) => handleInputChange('whatsapp', e.target.value)}
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-600/20 to-orange-700/20 border border-orange-600/30 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-orange-300 font-semibold mb-2 text-lg">¿Qué pasa después?</p>
            <ul className="text-gray-300 space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                <span>Nos contactaremos dentro de las 24hs</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                <span>Evaluación gratuita de tu vehículo</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                <span>Propuesta de compra sin compromiso</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-green-600/10 border border-green-600/30 rounded-xl p-4">
        <p className="text-green-300 text-sm">
          <strong>Importante:</strong> Al enviar este formulario, aceptás ser contactado por nuestro equipo de ventas para evaluar tu vehículo.
        </p>
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
            Vendé tu auto con nosotros
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Nos encargamos de todo el proceso de venta por vos, de forma segura y
            transparente
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="card-dark rounded-2xl shadow-lg p-4 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {renderStepIndicator()}

                {/* Step Content */}
                <div className="min-h-[300px] md:min-h-[400px]">
                  {currentStep === 1 && renderStep1()}
                  {currentStep === 2 && renderStep2()}
                  {currentStep === 3 && renderStep3()}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-700">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={currentStep === 1}
                    className={`px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 text-sm md:text-base ${
                      currentStep === 1
                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="hidden sm:inline">Anterior</span>
                    <span className="sm:hidden">←</span>
                  </button>

                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 flex items-center gap-2 text-sm md:text-base"
                    >
                      <span className="hidden sm:inline">Siguiente</span>
                      <span className="sm:hidden">→</span>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-4 md:px-6 py-2 md:py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 flex items-center gap-2 text-sm md:text-base"
                    >
                      <CheckCircle className="w-4 h-4 md:w-5 md:h-5" />
                      <span className="hidden sm:inline">Enviar solicitud</span>
                      <span className="sm:hidden">Enviar</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Benefits */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-2xl p-4 md:p-8 text-white sticky top-8">
              <h3 className="text-lg md:text-2xl font-bold mb-4 md:mb-6">
                Beneficios de consignar en Alcaza
              </h3>

              <div className="space-y-4 md:space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-3 md:gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center">
                        {benefit.icon}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 text-sm md:text-base">
                        {benefit.title}
                      </h4>
                      <p className="text-orange-100 text-xs md:text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 md:mt-8 pt-4 md:pt-8 border-t border-orange-400">
                <p className="text-xs md:text-sm text-orange-100 mb-4">
                  ¿Tenés dudas sobre el proceso de consignación?
                </p>
                <button className="w-full px-4 md:px-6 py-2 md:py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors text-sm md:text-base">
                  Contactar asesor
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consignation;
