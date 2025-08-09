
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Clock, Users, Star, Navigation, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { InteractiveMap } from "./InteractiveMap";

interface SmartRoute {
  id: number;
  name: string;
  type: string;
  duration: string;
  distance: string;
  difficulty: string;
  rating: number;
  participants: number;
  airQuality: string;
  shade: string;
  safety: string;
  description: string;
  startCoords: [number, number];
  endCoords: [number, number];
  startLocation: string;
  endLocation: string;
}

interface SmartRoutesProps {
  expanded?: boolean;
}

export const SmartRoutes = ({ expanded = false }: SmartRoutesProps) => {
  const [selectedRoute, setSelectedRoute] = useState<SmartRoute | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [navigationTime, setNavigationTime] = useState(0);
  const [currentPosition, setCurrentPosition] = useState<[number, number] | undefined>();
  const { toast } = useToast();

  // Rutas nacionales de Ecuador (coordenadas corregidas y estables)
  const routes: SmartRoute[] = [
    {
      id: 1,
      name: "Ruta del Malecón Verde - Guayaquil",
      type: "Ecológica",
      duration: "45",
      distance: "3.2 km",
      difficulty: "Fácil",
      rating: 4.8,
      participants: 127,
      airQuality: "Excelente",
      shade: "Alta",
      safety: "Muy Segura",
      description: "Disfruta del aire fresco del río Guayas con vistas panorámicas y espacios verdes.",
      startCoords: [-2.1969, -79.8890],
      endCoords: [-2.1950, -79.8870],
      startLocation: "Malecón 2000",
      endLocation: "Cerro Santa Ana"
    },
    {
      id: 2,
      name: "Centro Histórico Cultural - Quito",
      type: "Cultural",
      duration: "60",
      distance: "2.8 km",
      difficulty: "Moderada",
      rating: 4.6,
      participants: 89,
      airQuality: "Buena",
      shade: "Media",
      safety: "Segura",
      description: "Explora la historia de Quito colonial con puntos de realidad aumentada.",
      startCoords: [-0.2201, -78.5123],
      endCoords: [-0.2150, -78.5050],
      startLocation: "Plaza de la Independencia",
      endLocation: "La Ronda"
    },
    {
      id: 3,
      name: "Parques y Wellness - Cuenca",
      type: "Salud",
      duration: "30",
      distance: "2.1 km",
      difficulty: "Fácil",
      rating: 4.9,
      participants: 203,
      airQuality: "Excelente",
      shade: "Muy Alta",
      safety: "Muy Segura",
      description: "Circuito de bienestar conectando los principales parques de la ciudad patrimonio.",
      startCoords: [-2.9001, -79.0059],
      endCoords: [-2.8950, -79.0020],
      startLocation: "Parque Calderón",
      endLocation: "Barranco del Río Tomebamba"
    },
    {
      id: 4,
      name: "Ruta Volcánica - Baños",
      type: "Aventura",
      duration: "90",
      distance: "4.5 km",
      difficulty: "Difícil",
      rating: 4.7,
      participants: 156,
      airQuality: "Excelente",
      shade: "Baja",
      safety: "Segura",
      description: "Caminata con vistas espectaculares del volcán Tungurahua y aguas termales.",
      startCoords: [-1.3928, -78.4269],
      endCoords: [-1.3800, -78.4150],
      startLocation: "Centro de Baños",
      endLocation: "Mirador del Volcán"
    }
  ];

  const displayedRoutes = expanded ? routes : routes.slice(0, 2);

  const startNavigation = (route: SmartRoute) => {
    // Limpiar estado anterior
    setNavigationTime(0);
    setCurrentPosition(undefined);
    
    // Establecer nueva ruta
    setSelectedRoute(route);
    setCurrentPosition(route.startCoords);
    setIsNavigating(true);
    
    // Abrir modal con delay para evitar conflictos
    setTimeout(() => {
      setIsModalOpen(true);
    }, 100);
    
    toast({
      title: "🗺️ Navegación iniciada",
      description: `Ruta ${route.name}`,
    });

    // Simular progreso de navegación mejorado
    let timeElapsed = 0;
    const totalMinutes = parseInt(route.duration);
    const interval = setInterval(() => {
      timeElapsed += 1;
      setNavigationTime(timeElapsed);
      
      const progress = timeElapsed / (totalMinutes * 60);
      
      if (progress <= 1) {
        const lat = route.startCoords[0] + (route.endCoords[0] - route.startCoords[0]) * progress;
        const lng = route.startCoords[1] + (route.endCoords[1] - route.startCoords[1]) * progress;
        setCurrentPosition([lat, lng]);
      }
      
      if (progress >= 1) {
        clearInterval(interval);
        setIsNavigating(false);
        toast({
          title: "🎯 ¡Destino alcanzado!",
          description: `Has completado la ruta ${route.name}`,
        });
      }
    }, 1000);
  };

  const stopNavigation = () => {
    setIsNavigating(false);
    setNavigationTime(0);
    setCurrentPosition(undefined);
    setIsModalOpen(false);
    setSelectedRoute(null);
    
    toast({
      title: "Navegación detenida",
      description: "Has cancelado la ruta activa",
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Rutas Inteligentes Nacionales</h2>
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
                  <span className="text-gray-600">{route.duration} min</span>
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
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                  onClick={() => startNavigation(route)}
                  disabled={isNavigating}
                >
                  <Navigation className="w-4 h-4 mr-1" />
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

      {/* Modal de Navegación Nacional Mejorado */}
      <Dialog open={isModalOpen} onOpenChange={(open) => {
        if (!open) {
          stopNavigation();
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="flex items-center space-x-2">
                <Navigation className="w-5 h-5 text-emerald-600" />
                <span>Navegación - {selectedRoute?.name}</span>
              </DialogTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={stopNavigation}
                className="text-red-600 hover:text-red-700"
              >
                <X className="w-4 h-4 mr-1" />
                Finalizar
              </Button>
            </div>
          </DialogHeader>

          {selectedRoute && (
            <div className="space-y-4">
              {/* Información de la ruta */}
              <Card className="p-4 bg-emerald-50">
                <h3 className="font-semibold text-emerald-900 mb-2">{selectedRoute.name}</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Desde: <span className="font-medium">{selectedRoute.startLocation}</span></p>
                    <p className="text-gray-600">Hasta: <span className="font-medium">{selectedRoute.endLocation}</span></p>
                  </div>
                  <div>
                    <p className="text-gray-600">Distancia: <span className="font-medium">{selectedRoute.distance}</span></p>
                    <p className="text-gray-600">Tiempo estimado: <span className="font-medium">{selectedRoute.duration} min</span></p>
                  </div>
                </div>
                {isNavigating && (
                  <div className="mt-3 pt-3 border-t border-emerald-200">
                    <div className="flex items-center space-x-2 text-emerald-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-mono text-lg">{formatTime(navigationTime)}</span>
                      <span className="text-sm">navegando...</span>
                    </div>
                  </div>
                )}
              </Card>

              {/* Mapa Nacional Interactivo Estable */}
              <Card className="p-4">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Mapa Nacional - Ecuador
                </h4>
                <InteractiveMap
                  startCoords={selectedRoute.startCoords}
                  endCoords={selectedRoute.endCoords}
                  routeName={selectedRoute.name}
                  isNavigating={isNavigating}
                  currentPosition={currentPosition}
                />
              </Card>

              {/* Información adicional */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-3 bg-blue-50">
                  <h4 className="font-medium text-blue-900 mb-2">Estado de la Ruta</h4>
                  <div className="space-y-1 text-sm text-blue-800">
                    <div>Calidad del aire: {selectedRoute.airQuality}</div>
                    <div>Nivel de sombra: {selectedRoute.shade}</div>
                    <div>Seguridad: {selectedRoute.safety}</div>
                  </div>
                </Card>
                
                <Card className="p-3 bg-green-50">
                  <h4 className="font-medium text-green-900 mb-2">Comunidad</h4>
                  <div className="space-y-1 text-sm text-green-800">
                    <div className="flex items-center">
                      <Star className="w-3 h-3 mr-1 text-yellow-500" />
                      {selectedRoute.rating} estrellas
                    </div>
                    <div className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      {selectedRoute.participants} usuarios
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
