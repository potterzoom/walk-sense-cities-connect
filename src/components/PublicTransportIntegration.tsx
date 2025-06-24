
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bus, Train, MapPin, Clock, Navigation } from "lucide-react";

export const PublicTransportIntegration = () => {
  const [selectedTransportType, setSelectedTransportType] = useState<string | null>(null);

  const transportOptions = [
    {
      id: 'metrovia',
      name: 'Metrovía',
      icon: Train,
      color: 'bg-blue-500',
      routes: ['L1', 'L2', 'L3'],
    },
    {
      id: 'bus',
      name: 'Buses Urbanos',
      icon: Bus,
      color: 'bg-emerald-500',
      routes: ['15', '23', '45', '67'],
    },
    {
      id: 'taxi',
      name: 'Paradas de Taxi',
      icon: MapPin,
      color: 'bg-yellow-500',
      routes: ['Malecón', 'Centro', 'Urdesa'],
    },
  ];

  const nearbyStops = [
    {
      name: "Estación Malecón 2000",
      type: "Metrovía L1",
      distance: "150m",
      walkTime: "2 min",
      lines: ["L1"],
      accessibility: true,
    },
    {
      name: "Parada Nueve de Octubre",
      type: "Bus Urbano",
      distance: "300m", 
      walkTime: "4 min",
      lines: ["15", "23", "45"],
      accessibility: false,
    },
    {
      name: "Terminal Terrestre",
      type: "Metrovía L2",
      distance: "800m",
      walkTime: "10 min", 
      lines: ["L2"],
      accessibility: true,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Bus className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-semibold text-gray-900">Transporte Público</h2>
      </div>

      {/* Transport Type Selector */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Tipos de Transporte</h3>
        <div className="grid grid-cols-3 gap-2">
          {transportOptions.map((transport) => (
            <Button
              key={transport.id}
              variant={selectedTransportType === transport.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedTransportType(
                selectedTransportType === transport.id ? null : transport.id
              )}
              className="flex flex-col items-center space-y-1 h-auto py-3"
            >
              <transport.icon className="w-5 h-5" />
              <span className="text-xs">{transport.name}</span>
            </Button>
          ))}
        </div>
      </Card>

      {/* Nearby Stops */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Paradas Cercanas</h3>
        <div className="space-y-3">
          {nearbyStops.map((stop, index) => (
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
            Horarios Metrovía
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
