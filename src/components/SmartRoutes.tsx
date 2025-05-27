
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Users, Star } from "lucide-react";

interface SmartRoutesProps {
  expanded?: boolean;
}

export const SmartRoutes = ({ expanded = false }: SmartRoutesProps) => {
  const routes = [
    {
      id: 1,
      name: "Ruta del Malecón Verde",
      type: "Ecológica",
      duration: "45 min",
      distance: "3.2 km",
      difficulty: "Fácil",
      rating: 4.8,
      participants: 127,
      airQuality: "Excelente",
      shade: "Alta",
      safety: "Muy Segura",
      image: "/placeholder.svg",
      description: "Disfruta del aire fresco del río con vistas panorámicas y espacios verdes."
    },
    {
      id: 2,
      name: "Centro Histórico Cultural",
      type: "Cultural",
      duration: "60 min",
      distance: "2.8 km",
      difficulty: "Moderada",
      rating: 4.6,
      participants: 89,
      airQuality: "Buena",
      shade: "Media",
      safety: "Segura",
      image: "/placeholder.svg",
      description: "Explora la historia de Guayaquil con puntos de realidad aumentada."
    },
    {
      id: 3,
      name: "Parques y Wellness",
      type: "Salud",
      duration: "30 min",
      distance: "2.1 km",
      difficulty: "Fácil",
      rating: 4.9,
      participants: 203,
      airQuality: "Excelente",
      shade: "Muy Alta",
      safety: "Muy Segura",
      image: "/placeholder.svg",
      description: "Circuito de bienestar conectando los principales parques urbanos."
    }
  ];

  const displayedRoutes = expanded ? routes : routes.slice(0, 2);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Rutas Inteligentes</h2>
        {!expanded && (
          <Button variant="ghost" size="sm" className="text-emerald-600">
            Ver todas
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {displayedRoutes.map((route) => (
          <Card key={route.id} className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{route.name}</h3>
                    <Badge className="bg-emerald-100 text-emerald-800 text-xs">
                      {route.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{route.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-xs">
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-gray-500" />
                  <span className="text-gray-600">{route.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-gray-500" />
                  <span className="text-gray-600">{route.distance}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-3 h-3 text-gray-500" />
                  <span className="text-gray-600">{route.participants}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-700">{route.rating}</span>
                  <span className="text-xs text-gray-500">({route.participants} caminantes)</span>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                  Iniciar Ruta
                </Button>
              </div>

              <div className="flex space-x-2">
                <Badge variant="outline" className="text-xs">
                  Aire: {route.airQuality}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Sombra: {route.shade}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {route.safety}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
