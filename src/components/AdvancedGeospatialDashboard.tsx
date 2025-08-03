
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Navigation, 
  Zap, 
  Brain, 
  Accessibility,
  MapPin,
  Activity,
  TrendingUp,
  Wifi
} from "lucide-react";
import { useGeospatialOptimization } from "@/hooks/useGeospatialOptimization";
import { useRealtimeIoT } from "@/hooks/useRealtimeIoT";
import { useIntelligentRecommendations } from "@/hooks/useIntelligentRecommendations";
import { useAdvancedAccessibility } from "@/hooks/useAdvancedAccessibility";

export const AdvancedGeospatialDashboard = () => {
  const [selectedCity, setSelectedCity] = useState<string>('Guayaquil');
  const [currentLocation, setCurrentLocation] = useState({ lat: -2.1969, lng: -79.8890 });
  
  const { 
    findNearbyPaths, 
    calculateOptimizedRoute, 
    loading: geoLoading 
  } = useGeospatialOptimization();
  
  const { 
    sensorData, 
    walkabilityUpdates, 
    getCongestionData,
    loading: iotLoading 
  } = useRealtimeIoT();
  
  const { 
    getPersonalizedRoutes, 
    userProfile,
    loading: aiLoading 
  } = useIntelligentRecommendations();
  
  const { 
    findAccessibleRoute,
    loading: accessLoading 
  } = useAdvancedAccessibility();

  const [nearbyPaths, setNearbyPaths] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [accessibleRoutes, setAccessibleRoutes] = useState<any[]>([]);

  // Load nearby optimized paths
  useEffect(() => {
    const loadPaths = async () => {
      const paths = await findNearbyPaths(currentLocation, 1000, selectedCity);
      setNearbyPaths(paths);
    };
    loadPaths();
  }, [selectedCity, currentLocation, findNearbyPaths]);

  const handleOptimizeRoute = async () => {
    const destination = { lat: -2.2035, lng: -79.8840 }; // Parque Centenario
    
    try {
      const routes = await getPersonalizedRoutes(destination, currentLocation);
      setRecommendations(routes);
    } catch (error) {
      console.error('Error getting personalized routes:', error);
    }
  };

  const handleAccessibilityRoute = async () => {
    const destination = { lat: -2.2035, lng: -79.8840 };
    
    const accessibilityProfile = {
      type: 'wheelchair' as const,
      requirements: {
        maxSlope: 0.08,
        avoidStairs: true,
        needAudioCues: false,
        needVisualCues: true,
        requiredPathWidth: 1.2,
        maxWalkingDistance: 2000
      }
    };

    try {
      const accessibleRoute = await findAccessibleRoute(
        currentLocation, 
        destination, 
        accessibilityProfile
      );
      if (accessibleRoute) {
        setAccessibleRoutes([accessibleRoute]);
      }
    } catch (error) {
      console.error('Error finding accessible route:', error);
    }
  };

  const getSafetyColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const isLoading = geoLoading || iotLoading || aiLoading || accessLoading;

  return (
    <div className="space-y-6 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Brain className="w-6 h-6 text-emerald-600" />
          <h1 className="text-2xl font-bold text-gray-900">
            Sistema Geoespacial Avanzado
          </h1>
        </div>
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="Guayaquil">Guayaquil</option>
          <option value="Quito">Quito</option>
          <option value="Cuenca">Cuenca</option>
        </select>
      </div>

      {/* Real-time IoT Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-blue-600" />
              <h3 className="font-medium">Sensores IoT</h3>
            </div>
            <Badge variant="outline" className="bg-blue-50">
              <Wifi className="w-3 h-3 mr-1" />
              {sensorData.length} activos
            </Badge>
          </div>
          <p className="text-2xl font-bold text-blue-600">{sensorData.length}</p>
          <p className="text-xs text-gray-600">Sensores en tiempo real</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <h3 className="font-medium">Walkability</h3>
            </div>
            <Badge variant="outline" className="bg-emerald-50">
              {walkabilityUpdates.length} actualizaciones
            </Badge>
          </div>
          <p className="text-2xl font-bold text-emerald-600">
            {walkabilityUpdates[0]?.score.toFixed(0) || '85'}
          </p>
          <p className="text-xs text-gray-600">Puntaje promedio</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              <h3 className="font-medium">Rutas Cerca</h3>
            </div>
            <Badge variant="outline" className="bg-purple-50">
              {nearbyPaths.length} disponibles
            </Badge>
          </div>
          <p className="text-2xl font-bold text-purple-600">{nearbyPaths.length}</p>
          <p className="text-xs text-gray-600">Rutas optimizadas</p>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button 
          onClick={handleOptimizeRoute}
          disabled={isLoading}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          <Navigation className="w-4 h-4 mr-2" />
          Rutas Inteligentes
        </Button>
        
        <Button 
          onClick={handleAccessibilityRoute}
          disabled={isLoading}
          variant="outline"
        >
          <Accessibility className="w-4 h-4 mr-2" />
          Ruta Accesible
        </Button>
        
        <Button 
          onClick={() => window.location.reload()}
          disabled={isLoading}
          variant="outline"
        >
          <Zap className="w-4 h-4 mr-2" />
          Actualizar Sensores
        </Button>
      </div>

      {/* Optimization Results */}
      {nearbyPaths.length > 0 && (
        <Card className="p-4">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-emerald-600" />
            Rutas Optimizadas Cercanas
          </h3>
          <div className="space-y-3">
            {nearbyPaths.slice(0, 3).map((path, index) => (
              <div key={index} className="border rounded-lg p-3 bg-white/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{path.id}</span>
                  <div className="flex items-center space-x-2">
                    <Badge className={getSafetyColor(path.safetyScore)}>
                      Seguridad: {path.safetyScore}/100
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
                  <div>
                    <div className="flex items-center justify-between">
                      <span>Accesibilidad:</span>
                      <span className="font-medium">{path.accessibility}%</span>
                    </div>
                    <Progress value={path.accessibility} className="h-1 mt-1" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <span>Congestión:</span>
                      <span className="font-medium">{path.congestionLevel}%</span>
                    </div>
                    <Progress value={path.congestionLevel} className="h-1 mt-1" />
                  </div>
                </div>
                
                <div className="mt-2 text-xs text-gray-500">
                  Distancia: {path.distance?.toFixed(0) || 'N/A'}m
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* AI Recommendations */}
      {recommendations.length > 0 && (
        <Card className="p-4">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-blue-600" />
            Recomendaciones Inteligentes
          </h3>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div key={index} className="border rounded-lg p-3 bg-gradient-to-r from-blue-50 to-emerald-50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">Ruta Recomendada {index + 1}</span>
                  <Badge className="bg-blue-100 text-blue-800">
                    Puntaje: {rec.score?.toFixed(1) || 'N/A'}
                  </Badge>
                </div>
                
                <div className="text-xs text-gray-600 mb-2">
                  <strong>Tiempo estimado:</strong> {rec.estimatedTime || 15} min
                </div>
                
                {rec.reasoning && (
                  <div className="text-xs text-gray-700">
                    <strong>Razones:</strong> {rec.reasoning.slice(0, 2).join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Accessibility Routes */}
      {accessibleRoutes.length > 0 && (
        <Card className="p-4">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <Accessibility className="w-5 h-5 mr-2 text-purple-600" />
            Rutas Accesibles
          </h3>
          <div className="space-y-3">
            {accessibleRoutes.map((route, index) => (
              <div key={index} className="border rounded-lg p-3 bg-purple-50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">Ruta Accesible</span>
                  <Badge className="bg-purple-100 text-purple-800">
                    Score: {(route.accessibilityScore * 100).toFixed(0)}%
                  </Badge>
                </div>
                
                <div className="text-xs text-gray-600 space-y-1">
                  <div><strong>Barreras detectadas:</strong> {route.barriers.length}</div>
                  <div><strong>Instrucciones hápticas:</strong> {route.hapticInstructions.length}</div>
                  <div><strong>Guía de audio:</strong> {route.audioGuide.length} pasos</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {isLoading && (
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Procesando datos geoespaciales...</p>
          </div>
        </div>
      )}
    </div>
  );
};
