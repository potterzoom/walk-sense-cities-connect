
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Accessibility, 
  Mountain, 
  MapPin, 
  AlertCircle,
  CheckCircle,
  Navigation
} from "lucide-react";

export const AccessibilityFeatures = () => {
  const [accessibilityMode, setAccessibilityMode] = useState({
    wheelchair: false,
    avoidCobblestone: true,
    rampAccess: true,
    publicTransport: true,
  });

  const accessibilityOptions = [
    {
      id: 'wheelchair',
      label: 'Acceso en Silla de Ruedas',
      description: 'Evitar escalones y superficies irregulares',
      icon: Accessibility,
    },
    {
      id: 'avoidCobblestone',
      label: 'Evitar Calles Empedradas',
      description: 'Ideal para Cuenca y centros históricos',
      icon: Mountain,
    },
    {
      id: 'rampAccess',
      label: 'Priorizar Rampas',
      description: 'Buscar accesos con rampas disponibles',
      icon: Navigation,
    },
    {
      id: 'publicTransport',
      label: 'Cerca del Transporte Público',
      description: 'Mostrar paradas de bus cercanas',
      icon: MapPin,
    },
  ];

  const routeRecommendations = [
    {
      name: "Malecón 2000",
      accessibility: "Excelente",
      features: ["Rampas", "Superficie lisa", "Transporte público"],
      difficulty: "low"
    },
    {
      name: "Centro Histórico Cuenca",
      accessibility: "Limitada",
      features: ["Calles empedradas", "Escalones frecuentes"],
      difficulty: "high"
    },
    {
      name: "Parque Centenario",
      accessibility: "Buena",
      features: ["Senderos pavimentados", "Algunas rampas"],
      difficulty: "medium"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'low':
        return 'bg-emerald-100 text-emerald-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'low':
        return <CheckCircle className="w-4 h-4 text-emerald-600" />;
      case 'medium':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'high':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Accessibility className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-semibold text-gray-900">Accesibilidad Ecuador</h2>
      </div>

      {/* Accessibility Settings */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Configuración de Accesibilidad</h3>
        <div className="space-y-4">
          {accessibilityOptions.map((option) => (
            <div key={option.id} className="flex items-center justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <option.icon className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">{option.label}</p>
                  <p className="text-xs text-gray-500">{option.description}</p>
                </div>
              </div>
              <Switch
                checked={accessibilityMode[option.id as keyof typeof accessibilityMode]}
                onCheckedChange={(checked) =>
                  setAccessibilityMode(prev => ({ ...prev, [option.id]: checked }))
                }
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Route Recommendations */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Rutas Recomendadas</h3>
        <div className="space-y-3">
          {routeRecommendations.map((route, index) => (
            <div key={index} className="border rounded-lg p-3 bg-white/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm text-gray-900">{route.name}</span>
                <div className="flex items-center space-x-2">
                  {getDifficultyIcon(route.difficulty)}
                  <Badge className={getDifficultyColor(route.difficulty)}>
                    {route.accessibility}
                  </Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {route.features.map((feature, i) => (
                  <Badge key={i} variant="outline" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
