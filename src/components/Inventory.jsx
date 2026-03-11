import React, { useState } from 'react';
import { Star, MapPin, Gauge, Car } from 'lucide-react';
import VehicleDetail from './VehicleDetail';

const Inventory = () => {
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleViewDetails = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedVehicle(null);
  };
  const vehicles = [
    {
      id: 1,
      marca: 'Toyota',
      modelo: 'Corolla Cross',
      año: 2023,
      kilometraje: 15000,
      precio: 4500000,
      imagen: '/autos/toyota-corolla-cross.jpg',
      destacado: true,
      transmision: 'Automática',
      combustible: 'Nafta'
    },
    {
      id: 2,
      marca: 'Ford',
      modelo: 'Ranger XLT',
      año: 2022,
      kilometraje: 25000,
      precio: 5200000,
      imagen: '/autos/ford-ranger-xlt.jpg',
      destacado: true,
      transmision: 'Manual',
      combustible: 'Diesel'
    },
    {
      id: 3,
      marca: 'Volkswagen',
      modelo: 'Gol Trend',
      año: 2023,
      kilometraje: 12000,
      precio: 2800000,
      imagen: '/autos/vw-gol-trend.jpg',
      destacado: false,
      transmision: 'Manual',
      combustible: 'Nafta'
    },
    {
      id: 4,
      marca: 'Honda',
      modelo: 'HR-V EX',
      año: 2023,
      kilometraje: 18000,
      precio: 4200000,
      imagen: '/autos/honda-hrv-ex.jpg',
      destacado: true,
      transmision: 'Automática',
      combustible: 'Nafta'
    },
    {
      id: 5,
      marca: 'Nissan',
      modelo: 'Sentra Advance',
      año: 2022,
      kilometraje: 22000,
      precio: 3800000,
      imagen: '/autos/nissan-sentra-advance.jpg',
      destacado: false,
      transmision: 'Automática',
      combustible: 'Nafta'
    },
    {
      id: 6,
      marca: 'Chevrolet',
      modelo: 'Tracker Premier',
      año: 2023,
      kilometraje: 16000,
      precio: 4100000,
      imagen: '/autos/chevrolet-tracker-premier.jpg',
      destacado: true,
      transmision: 'Automática',
      combustible: 'Nafta'
    },
    {
      id: 7,
      marca: 'Fiat',
      modelo: 'Cronos',
      año: 2023,
      kilometraje: 8000,
      precio: 3200000,
      imagen: '/autos/fiat-cronos.jpg',
      destacado: false,
      transmision: 'Manual',
      combustible: 'Nafta'
    },
    {
      id: 8,
      marca: 'Renault',
      modelo: 'Kwid Zen',
      año: 2022,
      kilometraje: 15000,
      precio: 2500000,
      imagen: '/autos/renault-kwid.jpg',
      destacado: false,
      transmision: 'Manual',
      combustible: 'Nafta'
    },
    {
      id: 9,
      marca: 'Peugeot',
      modelo: '208 Allure',
      año: 2023,
      kilometraje: 10000,
      precio: 3500000,
      imagen: '/autos/peugeot-208.jpg',
      destacado: true,
      transmision: 'Manual',
      combustible: 'Nafta'
    },
    {
      id: 10,
      marca: 'Toyota',
      modelo: 'Yaris Hatchback',
      año: 2022,
      kilometraje: 18000,
      precio: 2900000,
      imagen: '/autos/yaris-hatchback.jpg',
      destacado: false,
      transmision: 'Manual',
      combustible: 'Nafta'
    },
    {
      id: 11,
      marca: 'Toyota',
      modelo: 'Etios Sedan',
      año: 2023,
      kilometraje: 12000,
      precio: 3100000,
      imagen: '/autos/etios-sedan.jpg',
      destacado: false,
      transmision: 'Manual',
      combustible: 'Nafta'
    }
  ];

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
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
            Nuestro Inventario
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubri nuestra selección de vehículos seminuevos con la mejor garantía del mercado
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {vehicles.map((vehicle) => (
            <div 
              key={vehicle.id}
              className="card-dark rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Vehicle Image */}
              <div className="relative">
                <img 
                  src={vehicle.imagen}
                  alt={`${vehicle.marca} ${vehicle.modelo}`}
                  className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Destacado Badge */}
                {vehicle.destacado && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold">
                    Destacado
                  </div>
                )}
                
                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="bg-white/90 backdrop-blur-sm p-2 rounded-lg hover:bg-white transition-colors">
                    <Star className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Vehicle Info */}
              <div className="p-4 md:p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white">
                      {vehicle.marca} {vehicle.modelo}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base">{vehicle.año}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg md:text-2xl font-bold text-orange-500">
                      {formatPrice(vehicle.precio)}
                    </div>
                  </div>
                </div>

                {/* Vehicle Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Gauge className="w-4 h-4 text-orange-500" />
                    <span className="text-xs md:text-sm">{formatKm(vehicle.kilometraje)} km</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Car className="w-4 h-4 text-orange-500" />
                    <span className="text-xs md:text-sm">{vehicle.transmision}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    <span className="text-xs md:text-sm">Córdoba</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 md:gap-3">
                  <button 
                    onClick={() => handleViewDetails(vehicle)}
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-2 md:py-3 rounded-lg font-semibold transition-colors text-sm md:text-base"
                  >
                    Ver detalles
                  </button>
                  <button className="px-3 md:px-4 py-2 md:py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">
                    <Star className="w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="px-6 md:px-8 py-3 md:py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition-colors text-sm md:text-base">
            Ver más vehículos
          </button>
        </div>

        {/* Vehicle Detail Modal */}
        <VehicleDetail 
          vehicle={selectedVehicle} 
          isOpen={isDetailOpen} 
          onClose={handleCloseDetail} 
        />
      </div>
    </section>
  );
};

export default Inventory;
