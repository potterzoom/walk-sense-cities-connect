
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Brain, Route, Clock, MapPin, AlertCircle } from "lucide-react";
import { useLocalDataIntegration } from "@/hooks/useLocalDataIntegration";

export const RoutePredictor = () => {
  const [routePoints, setRoutePoints] = useState<Array<{ lat: number; lng: number }>>([]);
  const [timeOfDay, setTimeOfDay] = useState('');
  const [prediction, setPrediction] = useState<any>(null);
  const [alternatives, setAlternatives] = useState<any[]>([]);
  
  const { loading, predictRouteSafety, getSafeAlternatives } = useLocalDataIntegration();

  const simulateRoute = () => {
    // Simular una ruta desde el Malecón hasta el Parque Centenario
    const sampleRoute = [
      { lat: -2.1969, lng: -79.8890 }, // Malecón
      { lat: -2.1985, lng: -79.8875 }, // Punto intermedio 1
      { lat: -2.2010, lng: -79.8855 }, // Punto intermedio 2
      { lat: -2.2035, lng: -79.8840 }, // Parque Centenario
    ];
    setRoutePoints(sampleRoute);
  };

  const analyzeRoute = async () => {
    if (routePoints.length === 0 || !timeOfDay) {
      alert('Por favor, configure una ruta y seleccione la hora');
      return;
    }

    try {
      const [predictionResult, alternativesResult] = await Promise.all([
        predictRouteSafety(routePoints, timeOfDay),
        getSafeAlternatives(routePoints, { prioritize_safety: true })
      ]);

      setPrediction(predictionResult);
      setAlternatives(alternativesResult);
    } catch (error) {
      console.error('Error analyzing route:', error);
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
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

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Brain className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-semibold text-gray-900">Predictor de Seguridad IA</h2>
      </div>

      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Configurar Ruta
            </label>
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={simulateRoute}
                className="flex-1"
              >
                <Route className="w-4 h-4 mr-2" />
                Ruta Demo
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                disabled
              >
                <MapPin className="w-4 h-4 mr-2" />
                Personalizar
              </Button>
            </div>
            {routePoints.length > 0 && (
              <p className="text-xs text-gray-500 mt-1">
                Ruta configurada: {routePoints.length} puntos
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Hora del Recorrido
            </label>
            <Input
              type="time"
              value={timeOfDay}
              onChange={(e) => setTimeOfDay(e.target.value)}
              className="w-full"
            />
          </div>

          <Button 
            onClick={analyzeRoute}
            disabled={loading || routePoints.length === 0 || !timeOfDay}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
          >
            {loading ? (
              <>
                <Brain className="w-4 h-4 mr-2 animate-pulse" />
                Analizando con IA...
              </>
            ) : (
              <>
                <Brain className="w-4 h-4 mr-2" />
                Analizar Seguridad
              </>
            )}
          </Button>
        </div>
      </Card>

      {prediction && (
        <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <AlertCircle className="w-4 h-4 mr-2" />
            Análisis de Seguridad
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Puntuación General</span>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900">{prediction.overall_score}/100</span>
                <Badge className={getRiskColor(prediction.risk_level)}>
                  {prediction.risk_level === 'low' ? 'Bajo Riesgo' :
                   prediction.risk_level === 'medium' ? 'Riesgo Medio' : 'Alto Riesgo'}
                </Badge>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">Factores Temporales</span>
              </div>
              <p className="text-xs text-gray-600">{prediction.time_factors.description}</p>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-medium text-gray-700">Recomendaciones:</span>
              {prediction.general_recommendations.map((rec: string, index: number) => (
                <div key={index} className="bg-blue-50 rounded p-2">
                  <p className="text-xs text-blue-800">• {rec}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {alternatives.length > 0 && (
        <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Rutas Alternativas Seguras</h3>
          <div className="space-y-3">
            {alternatives.map((alt: any, index: number) => (
              <div key={index} className="border rounded-lg p-3 bg-white/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm text-gray-900">{alt.name}</span>
                  <Badge className="bg-emerald-100 text-emerald-800 text-xs">
                    {alt.safety_score}/100
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-2">
                  <span>+{alt.additional_distance} km</span>
                  <span>{alt.estimated_time}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {alt.highlights.map((highlight: string, i: number) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
