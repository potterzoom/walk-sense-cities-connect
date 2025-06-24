
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, TrendingDown, TrendingUp, MapPin } from "lucide-react";
import { useLocalDataIntegration } from "@/hooks/useLocalDataIntegration";

export const SafetyAnalytics = () => {
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [safetyData, setSafetyData] = useState<any>(null);
  const [municipalData, setMunicipalData] = useState<any>(null);
  
  const { 
    loading, 
    error, 
    analyzeSafety, 
    getMunicipalData,
    fetchCrimeData 
  } = useLocalDataIntegration();

  useEffect(() => {
    // Obtener ubicación actual
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setCurrentLocation(location);
          loadSafetyData(location);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Usar ubicación por defecto (Guayaquil centro)
          const defaultLocation = { lat: -2.1969, lng: -79.8890 };
          setCurrentLocation(defaultLocation);
          loadSafetyData(defaultLocation);
        }
      );
    }
  }, []);

  const loadSafetyData = async (location: { lat: number; lng: number }) => {
    try {
      // Análisis de seguridad
      const safety = await analyzeSafety({ ...location, area_code: 'GYE_001' });
      setSafetyData(safety);

      // Datos municipales
      const municipal = await getMunicipalData('guayaquil_pedestrian', location);
      setMunicipalData(municipal.data);
    } catch (err) {
      console.error('Error loading safety data:', err);
    }
  };

  const refreshData = () => {
    if (currentLocation) {
      loadSafetyData(currentLocation);
    }
  };

  const getSafetyColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'bg-emerald-100 text-emerald-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSafetyIcon = (level: string) => {
    switch (level) {
      case 'high':
        return <Shield className="w-4 h-4 text-emerald-600" />;
      case 'medium':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'low':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default:
        return <MapPin className="w-4 h-4 text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Análisis de Seguridad</h2>
        </div>
        <Card className="p-6 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Análisis de Seguridad</h2>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={refreshData}
          className="text-emerald-600"
        >
          Actualizar
        </Button>
      </div>

      {error && (
        <Card className="p-4 bg-red-50 border-red-200">
          <p className="text-red-600 text-sm">{error}</p>
        </Card>
      )}

      {safetyData && (
        <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getSafetyIcon(safetyData.level)}
                <span className="font-medium text-gray-900">Nivel de Seguridad</span>
              </div>
              <Badge className={getSafetyColor(safetyData.level)}>
                {safetyData.level === 'high' ? 'Alto' : 
                 safetyData.level === 'medium' ? 'Medio' : 'Bajo'}
              </Badge>
            </div>

            <div className="bg-gray-100 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Puntuación de Seguridad</span>
                <span className="text-lg font-bold text-gray-900">{safetyData.score}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    safetyData.score >= 70 ? 'bg-emerald-500' :
                    safetyData.score >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${safetyData.score}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Incidentes (30d)</span>
                <div className="flex items-center space-x-1">
                  <span className="font-medium">{safetyData.total_incidents}</span>
                  {safetyData.total_incidents > 5 ? 
                    <TrendingUp className="w-3 h-3 text-red-500" /> :
                    <TrendingDown className="w-3 h-3 text-emerald-500" />
                  }
                </div>
              </div>
              <div>
                <span className="text-gray-500">Alta Severidad</span>
                <p className="font-medium">{safetyData.high_severity_incidents}</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>Recomendación:</strong> {safetyData.recommendation}
              </p>
            </div>
          </div>
        </Card>
      )}

      {municipalData && (
        <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Datos Municipales</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Flujo Peatonal</span>
              <Badge variant="outline" className="text-xs">
                {municipalData.flow_level === 'high' ? 'Alto' :
                 municipalData.flow_level === 'medium' ? 'Medio' : 'Bajo'}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Calidad de Aceras</span>
              <Badge variant="outline" className="text-xs">
                {municipalData.sidewalk_quality === 'excellent' ? 'Excelente' :
                 municipalData.sidewalk_quality === 'good' ? 'Buena' : 'Regular'}
              </Badge>
            </div>

            <div>
              <span className="text-sm text-gray-600 mb-2 block">Accesibilidad</span>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span>Silla de ruedas</span>
                  <span className={municipalData.accessibility.wheelchair_accessible ? 'text-emerald-600' : 'text-red-600'}>
                    {municipalData.accessibility.wheelchair_accessible ? '✓' : '✗'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>Guías táctiles</span>
                  <span className={municipalData.accessibility.tactile_guides ? 'text-emerald-600' : 'text-red-600'}>
                    {municipalData.accessibility.tactile_guides ? '✓' : '✗'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
