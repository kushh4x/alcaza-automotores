import React, { useState } from 'react';
import { X, Phone, MapPin, Gauge, Car, Calendar, Fuel, Settings, Star, Heart, Share2 } from 'lucide-react';

const VehicleDetail = ({ vehicle, isOpen, onClose }) => {
  if (!isOpen) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatKm = (km) => {
    return new Intl.NumberFormat('es-AR').format(km);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-95"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-black rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          
          {/* Close button */}
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={onClose}
              className="p-2 bg-gray-800/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Image Gallery */}
          <div className="relative">
            <img 
              src={vehicle.imagen}
              alt={`${vehicle.marca} ${vehicle.modelo}`}
              className="w-full h-96 object-cover"
            />
            
            {/* Destacado Badge */}
            {vehicle.destacado && (
              <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Destacado
              </div>
            )}

            {/* Quick Actions */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button className="p-3 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-3 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-8 sm:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Info */}
              <div className="lg:col-span-2">
                {/* Title and Price */}
                <div className="mb-6">
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {vehicle.marca} {vehicle.modelo}
                  </h1>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-gray-400">{vehicle.año}</span>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-gray-400">4.8 (23 reseñas)</span>
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-orange-500">
                    {formatPrice(vehicle.precio)}
                  </div>
                </div>

                {/* Key Specifications */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-gray-800 rounded-xl p-4 text-center">
                    <Gauge className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-white font-semibold">{formatKm(vehicle.kilometraje)} km</div>
                    <div className="text-gray-400 text-sm">Kilometraje</div>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 text-center">
                    <Settings className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-white font-semibold">{vehicle.transmision}</div>
                    <div className="text-gray-400 text-sm">Transmisión</div>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 text-center">
                    <Fuel className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-white font-semibold">{vehicle.combustible}</div>
                    <div className="text-gray-400 text-sm">Combustible</div>
                  </div>
                  <div className="bg-gray-800 rounded-xl p-4 text-center">
                    <Calendar className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                    <div className="text-white font-semibold">{vehicle.año}</div>
                    <div className="text-gray-400 text-sm">Año</div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-4">Descripción</h3>
                  <p className="text-gray-300 leading-relaxed">
                    El {vehicle.marca} {vehicle.modelo} es una excelente opción para quienes buscan calidad, 
                    confort y seguridad. Con solo {formatKm(vehicle.kilometraje)} kilómetros, este vehículo 
                    se encuentra en impecables condiciones y cuenta con todos los servicios al día. Ideal para 
                    familia o trabajo, combina eficiencia con un diseño moderno y atractivo.
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-4">Características Principales</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Aire acondicionado</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Direction hidráulica</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>ABS con EBD</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Airbags delanteros</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Alzavidrios eléctricos</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Central bloqueo</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>MP3 / Bluetooth</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Faros de LED</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Sensor de estacionamiento</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Contact Actions */}
                <div className="bg-gray-800 rounded-2xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-white mb-4">¿Interesado?</h3>
                  
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 mb-3">
                    Solicitar prueba de manejo
                  </button>
                  
                  <button className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all duration-300 mb-3">
                    <Phone className="w-5 h-5 inline mr-2" />
                    Llamar ahora
                  </button>
                  
                  <button className="w-full px-6 py-3 border border-gray-600 text-gray-300 hover:bg-gray-700 rounded-xl transition-colors">
                    <Share2 className="w-5 h-5 inline mr-2" />
                    Compartir
                  </button>
                </div>

                {/* Contact Info */}
                <div className="bg-gray-800 rounded-2xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-white mb-4">Información de Contacto</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-orange-500" />
                      <div>
                        <div className="text-white font-medium">Alcaza Automotores</div>
                        <div className="text-gray-400 text-sm">Fray Mamerto Esquiú 1500, Córdoba</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-orange-500" />
                      <div>
                        <div className="text-white font-medium">(351) 424-6890</div>
                        <div className="text-gray-400 text-sm">Lun a Vie: 8:30 a 18:30</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Financing */}
                <div className="bg-gradient-to-br from-orange-600/20 to-orange-700/20 border border-orange-600/30 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Financiación</h3>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Cuota fija</span>
                      <span className="text-orange-500 font-semibold">Desde $45.000/mes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Anticipo mínimo</span>
                      <span className="text-orange-500 font-semibold">30%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Plazo máximo</span>
                      <span className="text-orange-500 font-semibold">60 meses</span>
                    </div>
                  </div>
                  
                  <button className="w-full mt-4 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors text-sm">
                    Simular crédito
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;
