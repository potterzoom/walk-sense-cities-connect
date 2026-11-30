import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Navigation, MapPin, Clock, AlertTriangle, Route, Zap, Phone, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { InteractiveMap } from "./InteractiveMap";

interface RouteExample {
  id: string;
  name: string;
  start: string;
  end: string;
  duration: string;
  distance: string;
  difficulty: "easy" | "medium" | "hard";
  safetyScore: number;
  startCoords: [number, number];
  endCoords: [number, number];
}

export const InteractiveRouteMap = () => {
  const [selectedRoute, setSelectedRoute] = useState<RouteExample | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [navigationTime, setNavigationTime] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPosition, setCurrentPosition] = useState<[number, number] | undefined>();
  const { toast } = useToast();

  // Rutas populares de Guayaquil (mejoradas con coordenadas más precisas)
  const exampleRoutes: RouteExample[] = [
    {
      id: "route1",
      name: "Malecón Turístico",
      start: "Plaza de Armas",
      end: "Cerro Santa Ana",
      duration: "25 min",
      distance: "2.1 km",
      difficulty: "easy",
      safetyScore: 95,
      startCoords: [-2.1969, -79.8890],
      endCoords: [-2.1950, -79.8870]
    },
    {
      id: "route2", 
      name: "Parques y Cultura",
      start: "Parque Centenario",
      end: "Teatro Centro de Arte",
      duration: "18 min",
      distance: "1.4 km", 
      difficulty: "easy",
      safetyScore: 88,
      startCoords: [-2.2035, -79.8840],
      endCoords: [-2.2010, -79.8820]
    },
    {
      id: "route3",
      name: "Centro Histórico",
      start: "Catedral Metropolitana",
      end: "Mercado Artesanal",
      duration: "35 min",
      distance: "2.8 km",
      difficulty: "medium",
      safetyScore: 82,
      startCoords: [-2.1961, -79.8882],
      endCoords: [-2.1930, -79.8850]
    },
    {
      id: "route4",
      name: "Zona Comercial",
      start: "Mall del Sol",
      end: "Riocentro Entre Ríos",
      duration: "45 min",
      distance: "3.5 km",
      difficulty: "medium", 
      safetyScore: 75,
      startCoords: [-2.1500, -79.8900],
      endCoords: [-2.1800, -79.9200]
    }
  ];

  const navigationSteps = [
    "Iniciando navegación GPS...",
    "Caminando por ruta principal",
    "Girar según indicaciones", 
    "Continuar recto",
    "Aproximándose al destino",
    "¡Has llegado a tu destino!"
  ];

  const liveAlerts = [
    "🚧 Construcción detectada en 2 cuadras",
    "🚦 Semáforo en verde en 15 segundos",
    "👥 Zona concurrida detectada",
    "🌧️ Posible lluvia en 10 minutos",
    "📍 Parada de bus cercana disponible"
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isNavigating && selectedRoute) {
      interval = setInterval(() => {
        setNavigationTime(prev => {
          const newTime = prev + 1;
          
          if (newTime > 0 && newTime % 15 === 0) {
            setCurrentStep(prevStep => Math.min(prevStep + 1, navigationSteps.length - 1));
            
            // Simular movimiento en la ruta de manera más estable
            const totalDuration = parseInt(selectedRoute.duration) * 60;
            const progress = Math.min(newTime / totalDuration, 1);
            const lat = selectedRoute.startCoords[0] + (selectedRoute.endCoords[0] - selectedRoute.startCoords[0]) * progress;
            const lng = selectedRoute.startCoords[1] + (selectedRoute.endCoords[1] - selectedRoute.startCoords[1]) * progress;
            setCurrentPosition([lat, lng]);
          }

          // Completar navegación
          if (newTime >= parseInt(selectedRoute.duration) * 60) {
            setIsNavigating(false);
            setCurrentStep(navigationSteps.length - 1);
            toast({
              title: "🎯 ¡Destino alcanzado!",
              description: `Has completado la ruta ${selectedRoute.name}`,
            });
          }

          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isNavigating, selectedRoute, toast, navigationSteps.length]);

  const startNavigation = (route: RouteExample) => {
    // Limpiar estado anterior
    setNavigationTime(0);
    setCurrentStep(0);
    setCurrentPosition(undefined);
    
    // Establecer nueva ruta
    setSelectedRoute(route);
    setCurrentPosition(route.startCoords);
    setIsNavigating(true);
    
    // Abrir modal después de un pequeño delay para evitar conflictos
    setTimeout(() => {
      setIsModalOpen(true);
    }, 100);
    
    toast({
      title: "🗺️ Navegación iniciada",
      description: `Ruta hacia ${route.end}`,
    });
  };

  const stopNavigation = () => {
    setIsNavigating(false);
    setNavigationTime(0);
    setCurrentStep(0);
    setCurrentPosition(undefined);
    setIsModalOpen(false);
    setSelectedRoute(null);
    
    toast({
      title: "Navegación detenida",
      description: "Has cancelado la ruta activa",
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "bg-emerald-100 text-emerald-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "hard": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getSafetyColor = (score: number) => {
    if (score >= 85) return "text-emerald-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Navigation className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-semibold text-gray-900">Rutas Interactivas - Guayaquil</h2>
      </div>

      <div className="space-y-3">
        <h3 className="font-medium text-gray-900">Rutas Populares</h3>
        {exampleRoutes.map((route) => (
          <Card key={route.id} className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-medium text-gray-900">{route.name}</h4>
                  <Badge className={getDifficultyColor(route.difficulty)}>
                    {route.difficulty}
                  </Badge>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <p className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {route.start} → {route.end}
                  </p>
                  
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {route.duration}
                    </span>
                    <span className="flex items-center">
                      <Route className="w-3 h-3 mr-1" />
                      {route.distance}
                    </span>
                    <span className={`flex items-center ${getSafetyColor(route.safetyScore)}`}>
                      <Zap className="w-3 h-3 mr-1" />
                      {route.safetyScore}% seguro
                    </span>
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={() => startNavigation(route)}
                disabled={isNavigating}
                className="ml-4 bg-emerald-600 hover:bg-emerald-700"
              >
                <Navigation className="w-4 h-4 mr-1" />
                Iniciar
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Modal de Navegación Mejorado */}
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
                    <p className="text-gray-600">Desde: <span className="font-medium">{selectedRoute.start}</span></p>
                    <p className="text-gray-600">Hasta: <span className="font-medium">{selectedRoute.end}</span></p>
                  </div>
                  <div>
                    <p className="text-gray-600">Distancia: <span className="font-medium">{selectedRoute.distance}</span></p>
                    <p className="text-gray-600">Tiempo estimado: <span className="font-medium">{selectedRoute.duration}</span></p>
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

              {/* Mapa Interactivo Estable */}
              <Card className="p-4">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Mapa de Navegación - Guayaquil
                </h4>
                <InteractiveMap
                  startCoords={selectedRoute.startCoords}
                  endCoords={selectedRoute.endCoords}
                  routeName={selectedRoute.name}
                  isNavigating={isNavigating}
                  currentPosition={currentPosition}
                />
              </Card>

              {/* Estado de navegación */}
              {isNavigating && (
                <Card className="p-4 bg-blue-50">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-blue-900">Estado de navegación</h4>
                    <div className="flex items-center space-x-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-mono text-lg">{formatTime(navigationTime)}</span>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded p-3 mb-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">{navigationSteps[currentStep]}</span>
                    </div>
                  </div>

                  <div className="text-xs text-blue-700">
                    Paso {currentStep + 1} de {navigationSteps.length}
                  </div>
                </Card>
              )}

              {/* Alertas en vivo */}
              <Card className="p-4">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <AlertTriangle className="w-4 h-4 mr-2 text-orange-600" />
                  Alertas en tiempo real
                </h4>
                <div className="space-y-2">
                  {liveAlerts.slice(0, 3).map((alert, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm p-2 bg-orange-50 rounded">
                      <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                      <span>{alert}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Botón de emergencia */}
              <Button
                variant="destructive"
                className="w-full flex items-center justify-center space-x-2"
                onClick={() => {
                  toast({
                    title: "🚨 Llamada de emergencia",
                    description: "Contactando servicios de emergencia...",
                  });
                }}
              >
                <Phone className="w-4 h-4" />
                <span>Llamada de Emergencia</span>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
