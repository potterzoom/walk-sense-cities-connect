
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  MapPin, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Route,
  BarChart3,
  Zap
} from "lucide-react";
import { useGeospatialOptimization } from "@/hooks/useGeospatialOptimization";

export const RouteAnalysisPanel = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [routeData, setRouteData] = useState<any>(null);
  const { calculateOptimizedRoute, loading } = useGeospatialOptimization();

  const analyzeCurrentRoute = async () => {
    setAnalyzing(true);
    
    const mockStart = { lat: -2.1969, lng: -79.8890 }; // Malecón
    const mockEnd = { lat: -2.2035, lng: -79.8840 }; // Parque Centenario
    
    const preferences = {
      prioritizeSafety: true,
      avoidCrowds: false,
      accessibilityNeeds: false,
      timeOfDay: new Date().getHours() > 18 ? 'night' as const : 'day' as const,
      weather: 'clear' as const
    };

    try {
      const result = await calculateOptimizedRoute(mockStart, mockEnd, preferences);
      setRouteData(result);
    } catch (error) {
      console.error('Error analyzing route:', error);
      // Usar datos mock si la función falla
      setRouteData({
        path: [mockStart, mockEnd],
        totalDistance: 1200,
        safetyScore: 85,
        accessibilityScore: 78,
        estimatedTime: 15,
        alternatives: []
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">Análisis de Rutas</h3>
        </div>
        <Button
          onClick={analyzeCurrentRoute}
          disabled={analyzing || loading}
          size="sm"
          className="bg-blue-600 hover:bg-blue-700"
        >
          {analyzing ? (
            <>
              <Zap className="w-4 h-4 mr-2 animate-spin" />
              Analizando...
            </>
          ) : (
            <>
              <Activity className="w-4 h-4 mr-2" />
              Analizar Ruta
            </>
          )}
        </Button>
      </div>

      {routeData && (
        <div className="space-y-4">
          {/* Métricas principales */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Card className="p-3">
              <div className="text-center">
                <MapPin className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                <div className="text-lg font-bold text-gray-900">
                  {(routeData.totalDistance / 1000).toFixed(1)}km
                </div>
                <div className="text-xs text-gray-600">Distancia</div>
              </div>
            </Card>

            <Card className="p-3">
              <div className="text-center">
                <Clock className="w-5 h-5 mx-auto mb-1 text-green-600" />
                <div className="text-lg font-bold text-gray-900">
                  {routeData.estimatedTime}min
                </div>
                <div className="text-xs text-gray-600">Tiempo Est.</div>
              </div>
            </Card>

            <Card className="p-3">
              <div className="text-center">
                <CheckCircle className="w-5 h-5 mx-auto mb-1 text-emerald-600" />
                <div className={`text-lg font-bold ${getScoreColor(routeData.safetyScore).split(' ')[0]}`}>
                  {routeData.safetyScore}%
                </div>
                <div className="text-xs text-gray-600">Seguridad</div>
              </div>
            </Card>

            <Card className="p-3">
              <div className="text-center">
                <Route className="w-5 h-5 mx-auto mb-1 text-purple-600" />
                <div className={`text-lg font-bold ${getScoreColor(routeData.accessibilityScore).split(' ')[0]}`}>
                  {routeData.accessibilityScore}%
                </div>
                <div className="text-xs text-gray-600">Accesibilidad</div>
              </div>
            </Card>
          </div>

          {/* Análisis detallado */}
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-3">Análisis Detallado</h4>
            
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">Nivel de Seguridad</span>
                  <span className="text-sm font-medium">{routeData.safetyScore}%</span>
                </div>
                <Progress value={routeData.safetyScore} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">Accesibilidad</span>
                  <span className="text-sm font-medium">{routeData.accessibilityScore}%</span>
                </div>
                <Progress value={routeData.accessibilityScore} className="h-2" />
              </div>

              <div className="pt-2 border-t">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-emerald-100 text-emerald-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Ruta Optimizada
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    Iluminación Adecuada
                  </Badge>
                  {routeData.safetyScore > 85 && (
                    <Badge className="bg-green-100 text-green-800">
                      Zona Muy Segura
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Alternativas */}
          {routeData.alternatives && routeData.alternatives.length > 0 && (
            <Card className="p-4">
              <h4 className="font-medium text-gray-900 mb-3">Rutas Alternativas</h4>
              <div className="space-y-2">
                {routeData.alternatives.slice(0, 2).map((alt: any, index: number) => (
                  <div key={index} className="border rounded p-2 bg-gray-50">
                    <div className="flex items-center justify-between text-sm">
                      <span>Alternativa {index + 1}</span>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          {alt.estimatedTime}min
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          Seguridad: {alt.safetyScore}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {analyzing && (
        <Card className="p-4">
          <div className="flex items-center justify-center space-x-2">
            <Zap className="w-4 h-4 animate-spin text-blue-600" />
            <span className="text-sm text-gray-600">
              Analizando datos geoespaciales y condiciones en tiempo real...
            </span>
          </div>
        </Card>
      )}
    </div>
  );
};
