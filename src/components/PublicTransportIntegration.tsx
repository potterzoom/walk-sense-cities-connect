
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bus, Train, MapPin, Clock, Navigation } from "lucide-react";

export const PublicTransportIntegration = () => {
  const [selectedTransportType, setSelectedTransportType] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('guayaquil');

  const transportSystems = {
    guayaquil: {
      name: 'Guayaquil',
      systems: [
        {
          id: 'metrovia',
          name: 'Metrovía',
          icon: Train,
          color: 'bg-blue-500',
          routes: ['Troncal 1', 'Troncal 2', 'Troncal 3', 'Troncal 4'],
          description: 'Sistema BRT de Guayaquil'
        },
        {
          id: 'aerovia',
          name: 'Aerovía',
          icon: Train,
          color: 'bg-green-500',
          routes: ['Línea Única'],
          description: 'Teleférico urbano'
        },
        {
          id: 'bus_urbano',
          name: 'Buses Urbanos',
          icon: Bus,
          color: 'bg-orange-500',
          routes: ['Línea 1', 'Línea 2', 'Línea 15', 'Línea 23'],
          description: 'Transporte urbano convencional'
        }
      ],
      stops: [
        {
          name: "Terminal Río Daule",
          type: "Metrovía Troncal 1",
          distance: "200m",
          walkTime: "3 min",
          lines: ["Troncal 1"],
          accessibility: true,
        },
        {
          name: "Estación Universidad Católica",
          type: "Metrovía Troncal 2", 
          distance: "450m",
          walkTime: "6 min",
          lines: ["Troncal 2"],
          accessibility: true,
        },
        {
          name: "Terminal Terrestre",
          type: "Metrovía Troncal 1",
          distance: "800m",
          walkTime: "10 min",
          lines: ["Troncal 1", "Troncal 4"],
          accessibility: true,
        },
        {
          name: "Estación Durán",
          type: "Aerovía",
          distance: "1.2km",
          walkTime: "15 min",
          lines: ["Línea Única"],
          accessibility: true,
        }
      ]
    },
    quito: {
      name: 'Quito',
      systems: [
        {
          id: 'metro_quito',
          name: 'Metro de Quito',
          icon: Train,
          color: 'bg-red-500',
          routes: ['Línea 1'],
          description: 'Metro subterráneo de Quito'
        },
        {
          id: 'ecovia',
          name: 'Ecovía',
          icon: Bus,
          color: 'bg-green-600',
          routes: ['Río Coca - Playón de la Marín'],
          description: 'Sistema BRT Norte-Sur'
        },
        {
          id: 'trole',
          name: 'Trolebús',
          icon: Bus,
          color: 'bg-blue-600',
          routes: ['Carcelén - Quitumbe'],
          description: 'Sistema de trolebús'
        },
        {
          id: 'metrobus',
          name: 'Metrobús-Q',
          icon: Bus,
          color: 'bg-purple-500',
          routes: ['Ofelia - Carcelén'],
          description: 'Sistema BRT Centro-Norte'
        }
      ],
      stops: [
        {
          name: "Estación La Magdalena",
          type: "Metro Línea 1",
          distance: "300m",
          walkTime: "4 min", 
          lines: ["Línea 1"],
          accessibility: true,
        },
        {
          name: "Estación San Francisco",
          type: "Metro Línea 1",
          distance: "150m",
          walkTime: "2 min",
          lines: ["Línea 1"],
          accessibility: true,
        },
        {
          name: "Terminal Quitumbe",
          type: "Trolebús",
          distance: "600m",
          walkTime: "8 min",
          lines: ["Carcelén - Quitumbe"],
          accessibility: true,
        },
        {
          name: "Río Coca",
          type: "Ecovía",
          distance: "400m",
          walkTime: "5 min",
          lines: ["Río Coca - Playón"],
          accessibility: false,
        }
      ]
    },
    cuenca: {
      name: 'Cuenca',
      systems: [
        {
          id: 'tranvia_cuenca',
          name: 'Tranvía Cuenca',
          icon: Train,
          color: 'bg-teal-500',
          routes: ['Línea 1'],
          description: 'Sistema de tranvía moderno'
        },
        {
          id: 'bus_cuenca',
          name: 'Buses SIT',
          icon: Bus,
          color: 'bg-indigo-500',
          routes: ['Línea 12', 'Línea 27', 'Línea 100'],
          description: 'Sistema Integrado de Transporte'
        }
      ],
      stops: [
        {
          name: "Estación Feria Libre",
          type: "Tranvía Línea 1",
          distance: "250m",
          walkTime: "3 min",
          lines: ["Línea 1"],
          accessibility: true,
        },
        {
          name: "Estación Parque de la Madre",
          type: "Tranvía Línea 1",
          distance: "180m",
          walkTime: "2 min",
          lines: ["Línea 1"],
          accessibility: true,
        },
        {
          name: "Terminal Terrestre",
          type: "Bus SIT",
          distance: "500m",
          walkTime: "7 min",
          lines: ["Línea 12", "Línea 27"],
          accessibility: false,
        },
        {
          name: "Estación Centro Histórico",
          type: "Tranvía Línea 1",
          distance: "120m",
          walkTime: "1 min",
          lines: ["Línea 1"],
          accessibility: true,
        }
      ]
    }
  };

  const currentSystem = transportSystems[selectedCity as keyof typeof transportSystems];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Bus className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-semibold text-gray-900">Transporte Público Ecuador</h2>
      </div>

      {/* City Selector */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Selecciona tu ciudad</h3>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(transportSystems).map(([key, city]) => (
            <Button
              key={key}
              variant={selectedCity === key ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedCity(key);
                setSelectedTransportType(null);
              }}
              className="text-xs"
            >
              {city.name}
            </Button>
          ))}
        </div>
      </Card>

      {/* Transport Type Selector */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Sistemas de Transporte - {currentSystem.name}</h3>
        <div className="space-y-2">
          {currentSystem.systems.map((transport) => (
            <div key={transport.id} className="border rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <transport.icon className="w-5 h-5" />
                  <div>
                    <span className="font-medium text-sm">{transport.name}</span>
                    <p className="text-xs text-gray-600">{transport.description}</p>
                  </div>
                </div>
                <Button
                  variant={selectedTransportType === transport.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTransportType(
                    selectedTransportType === transport.id ? null : transport.id
                  )}
                  className="text-xs"
                >
                  {selectedTransportType === transport.id ? "Ocultar" : "Ver rutas"}
                </Button>
              </div>
              
              {selectedTransportType === transport.id && (
                <div className="mt-3 pt-3 border-t">
                  <div className="flex flex-wrap gap-1">
                    {transport.routes.map((route, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {route}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Nearby Stops */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Paradas Cercanas - {currentSystem.name}</h3>
        <div className="space-y-3">
          {currentSystem.stops.map((stop, index) => (
            <div key={index} className="border rounded-lg p-3 bg-white/50">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm text-gray-900">{stop.name}</span>
                    {stop.accessibility && (
                      <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700">
                        Accesible
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-600">{stop.type}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span>{stop.distance}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{stop.walkTime}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {stop.lines.map((line, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {line}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" variant="ghost" className="text-xs">
                  <Navigation className="w-3 h-3 mr-1" />
                  Ir aquí
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-emerald-50 border-blue-200">
        <h3 className="font-medium text-blue-900 mb-3">Acciones Rápidas</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" className="text-xs">
            <Train className="w-4 h-4 mr-1" />
            Horarios {selectedCity === 'quito' ? 'Metro' : selectedCity === 'cuenca' ? 'Tranvía' : 'Metrovía'}
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            <Bus className="w-4 h-4 mr-1" />
            Rutas de Buses
          </Button>
        </div>
      </Card>
    </div>
  );
};
