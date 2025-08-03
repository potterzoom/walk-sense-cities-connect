
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Route, MapPin, Navigation, Accessibility, Clock } from "lucide-react";
import { useGeospatial } from "@/hooks/useGeospatial";
import { RouteAnalysisPanel } from "./RouteAnalysisPanel";
import { RouteReportsPanel } from "./RouteReportsPanel";

export const GeospatialRoutes = () => {
  const [startLocation, setStartLocation] = useState("");
  const [endLocation, setEndLocation] = useState("");
  const [routePreferences, setRoutePreferences] = useState({
    prioritize_safety: true,
    avoid_dark_areas: true,
    include_public_transport: false,
    accessibility_needs: false
  });
  const [routeData, setRouteData] = useState<any>(null);
  const [accessibilityType, setAccessibilityType] = useState<'wheelchair' | 'elderly' | 'visual_impairment'>('wheelchair');

  const { 
    loading, 
    error, 
    calculateSafeRoute, 
    findAccessiblePath, 
    analyzeAreaSafety,
    calculateDistance 
  } = useGeospatial();

  const handleCalculateRoute = async () => {
    if (!startLocation || !endLocation) return;

    // Mock coordinates for demo - in real app, use geocoding
    const start = { lat: -2.1969, lng: -79.8890 }; // Malecón
    const end = { lat: -2.2035, lng: -79.8840 }; // Parque Centenario

    try {
      const route = await calculateSafeRoute(start, end, routePreferences);
      const areaSafety = await analyzeAreaSafety(start, 1000);
      const distance = calculateDistance(start, end);

      setRouteData({
        route_points: route,
        total_distance: distance,
        estimated_time: Math.ceil(distance / 83.33), // ~5 km/h walking speed
        area_safety: areaSafety,
        start_address: startLocation,
        end_address: endLocation
      });
    } catch (err) {
      console.error('Error calculating route:', err);
    }
  };

  const handleAccessibleRoute = async () => {
    if (!startLocation || !endLocation) return;

    const start = { lat: -2.1969, lng: -79.8890 };
    const end = { lat: -2.2035, lng: -79.8840 };

    try {
      const accessibleRoute = await findAccessiblePath(start, end, accessibilityType);
      const distance = calculateDistance(start, end);

      setRouteData({
        route_points: accessibleRoute,
        total_distance: distance,
        estimated_time: Math.ceil(distance / 60), // Slower pace for accessibility
        accessibility_type: accessibilityType,
        start_address: startLocation,
        end_address: endLocation
      });
    } catch (err) {
      console.error('Error calculating accessible route:', err);
    }
  };

  const getSafetyScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Navigation className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-semibold text-gray-900">Sistema de Rutas Geoespaciales</h2>
      </div>

      <Tabs defaultValue="routes" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="routes">Rutas Inteligentes</TabsTrigger>
          <TabsTrigger value="analysis">Análisis</TabsTrigger>
          <TabsTrigger value="reports">Informes</TabsTrigger>
        </TabsList>

        <TabsContent value="routes" className="space-y-4">
          {/* Route Input */}
          <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Desde</label>
                <Input
                  placeholder="Ej: Malecón 2000, Guayaquil"
                  value={startLocation}
                  onChange={(e) => setStartLocation(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Hasta</label>
                <Input
                  placeholder="Ej: Parque Centenario, Guayaquil"
                  value={endLocation}
                  onChange={(e) => setEndLocation(e.target.value)}
                />
              </div>

              {/* Route Preferences */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Preferencias de Ruta</label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center space-x-2 text-xs">
                    <input
                      type="checkbox"
                      checked={routePreferences.prioritize_safety}
                      onChange={(e) => setRoutePreferences(prev => ({
                        ...prev,
                        prioritize_safety: e.target.checked
                      }))}
                    />
                    <span>Priorizar seguridad</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs">
                    <input
                      type="checkbox"
                      checked={routePreferences.avoid_dark_areas}
                      onChange={(e) => setRoutePreferences(prev => ({
                        ...prev,
                        avoid_dark_areas: e.target.checked
                      }))}
                    />
                    <span>Evitar zonas oscuras</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs">
                    <input
                      type="checkbox"
                      checked={routePreferences.include_public_transport}
                      onChange={(e) => setRoutePreferences(prev => ({
                        ...prev,
                        include_public_transport: e.target.checked
                      }))}
                    />
                    <span>Incluir transporte</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs">
                    <input
                      type="checkbox"
                      checked={routePreferences.accessibility_needs}
                      onChange={(e) => setRoutePreferences(prev => ({
                        ...prev,
                        accessibility_needs: e.target.checked
                      }))}
                    />
                    <span>Accesibilidad</span>
                  </label>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={handleCalculateRoute}
                  disabled={loading || !startLocation || !endLocation}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                >
                  <Route className="w-4 h-4 mr-2" />
                  Calcular Ruta Segura
                </Button>
                <Button
                  onClick={handleAccessibleRoute}
                  disabled={loading || !startLocation || !endLocation}
                  variant="outline"
                  className="flex-1"
                >
                  <Accessibility className="w-4 h-4 mr-2" />
                  Ruta Accesible
                </Button>
              </div>

              {routePreferences.accessibility_needs && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Tipo de Accesibilidad</label>
                  <select
                    value={accessibilityType}
                    onChange={(e) => setAccessibilityType(e.target.value as any)}
                    className="w-full p-2 border rounded-md text-sm"
                  >
                    <option value="wheelchair">Silla de ruedas</option>
                    <option value="elderly">Adulto mayor</option>
                    <option value="visual_impairment">Discapacidad visual</option>
                  </select>
                </div>
              )}

              {error && (
                <div className="text-red-600 text-sm p-2 bg-red-50 rounded">
                  {error}
                </div>
              )}
            </div>
          </Card>

          {/* Route Results */}
          {routeData && (
            <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3">Resultado de Ruta</h3>
              
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-gray-900">
                      {(routeData.total_distance / 1000).toFixed(1)}km
                    </div>
                    <div className="text-xs text-gray-600">Distancia</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-900 flex items-center justify-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {routeData.estimated_time}min
                    </div>
                    <div className="text-xs text-gray-600">Tiempo est.</div>
                  </div>
                  <div>
                    <div className={`text-lg font-bold ${getSafetyScoreColor(routeData.area_safety?.overall_score || 75)}`}>
                      {routeData.area_safety?.overall_score || 75}/100
                    </div>
                    <div className="text-xs text-gray-600">Seguridad</div>
                  </div>
                </div>

                {routeData.area_safety && (
                  <div className="bg-blue-50 rounded-lg p-3">
                    <h4 className="font-medium text-blue-900 mb-2">Análisis de Seguridad</h4>
                    <div className="space-y-1 text-sm">
                      {routeData.area_safety.safety_features?.map((feature: string, index: number) => (
                        <div key={index} className="text-blue-800">✓ {feature}</div>
                      ))}
                      {routeData.area_safety.risk_factors?.map((risk: string, index: number) => (
                        <div key={index} className="text-orange-700">⚠ {risk}</div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">Puntos de Ruta</h4>
                  {routeData.route_points?.slice(0, 3).map((point: any, index: number) => (
                    <div key={index} className="border rounded p-2 bg-white/50">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-3 h-3 text-gray-600" />
                          <span className="text-sm font-medium">
                            Punto {index + 1}
                          </span>
                        </div>
                        <Badge className={`text-xs ${getSafetyScoreColor(point.safety_score)} bg-gray-100`}>
                          {point.safety_score}/100
                        </Badge>
                      </div>
                      
                      {point.amenities && (
                        <div className="text-xs text-emerald-700 mb-1">
                          {point.amenities.join(' • ')}
                        </div>
                      )}
                      
                      {point.warnings && (
                        <div className="text-xs text-orange-700">
                          ⚠ {point.warnings.join(' • ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analysis">
          <RouteAnalysisPanel />
        </TabsContent>

        <TabsContent value="reports">
          <RouteReportsPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
};
