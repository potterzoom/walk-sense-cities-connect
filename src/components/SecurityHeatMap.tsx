
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Shield, Eye, RefreshCw } from 'lucide-react';
import { useLocalDataIntegration } from '@/hooks/useLocalDataIntegration';
import { ecuadorConfig } from '@/config/ecuadorConfig';

interface CrimeHotspot {
  id: string;
  location: { lat: number; lng: number };
  intensity: number; // 0-100
  crime_types: string[];
  incident_count: number;
  last_incident: string;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
}

export const SecurityHeatMap = () => {
  const [selectedCity, setSelectedCity] = useState('Guayaquil');
  const [hotspots, setHotspots] = useState<CrimeHotspot[]>([]);
  const [ecu911Connected, setEcu911Connected] = useState(false);
  const { loading, fetchCrimeData } = useLocalDataIntegration();

  useEffect(() => {
    loadSecurityData();
  }, [selectedCity]);

  const loadSecurityData = async () => {
    const cityCoords = ecuadorConfig.coordenadas[selectedCity as keyof typeof ecuadorConfig.coordenadas];
    if (!cityCoords) return;

    try {
      // Simular datos de mapa de calor de delincuencia
      const mockHotspots: CrimeHotspot[] = [
        {
          id: '1',
          location: { lat: cityCoords.lat + 0.01, lng: cityCoords.lng + 0.01 },
          intensity: 85,
          crime_types: ['robo', 'asalto'],
          incident_count: 23,
          last_incident: '2024-01-15T18:30:00Z',
          risk_level: 'high'
        },
        {
          id: '2',
          location: { lat: cityCoords.lat - 0.005, lng: cityCoords.lng + 0.015 },
          intensity: 45,
          crime_types: ['hurto'],
          incident_count: 8,
          last_incident: '2024-01-10T14:20:00Z',
          risk_level: 'medium'
        },
        {
          id: '3',
          location: { lat: cityCoords.lat + 0.02, lng: cityCoords.lng - 0.01 },
          intensity: 92,
          crime_types: ['robo', 'asalto', 'secuestro_express'],
          incident_count: 31,
          last_incident: '2024-01-16T20:45:00Z',
          risk_level: 'critical'
        }
      ];

      setHotspots(mockHotspots);
      
      // Simular conexión ECU911
      setTimeout(() => setEcu911Connected(true), 2000);
      
    } catch (error) {
      console.error('Error loading security data:', error);
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatTimeSince = (timestamp: string) => {
    const now = new Date();
    const incident = new Date(timestamp);
    const hours = Math.floor((now.getTime() - incident.getTime()) / (1000 * 60 * 60));
    
    if (hours < 24) return `Hace ${hours}h`;
    return `Hace ${Math.floor(hours / 24)}d`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Mapa de Calor - Seguridad Ciudadana</h2>
        <div className="flex items-center space-x-2">
          {ecu911Connected ? (
            <Badge className="bg-green-100 text-green-800">
              ECU911 Conectado
            </Badge>
          ) : (
            <Badge className="bg-gray-100 text-gray-800">
              Conectando ECU911...
            </Badge>
          )}
        </div>
      </div>

      {/* Selector de Ciudad */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {ecuadorConfig.ciudadesPrioritarias.slice(0, 3).map((ciudad) => (
            <Button
              key={ciudad}
              variant={selectedCity === ciudad ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCity(ciudad)}
              className="text-xs"
            >
              {ciudad}
            </Button>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={loadSecurityData}
            disabled={loading}
            className="ml-auto"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </Card>

      {/* Zonas de Riesgo */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3 flex items-center">
          <AlertTriangle className="w-4 h-4 mr-2 text-red-600" />
          Zonas de Alto Riesgo - {selectedCity}
        </h3>
        
        <div className="space-y-3">
          {hotspots
            .filter(spot => spot.risk_level === 'critical' || spot.risk_level === 'high')
            .map((hotspot) => (
            <div key={hotspot.id} className={`border rounded-lg p-3 ${getRiskColor(hotspot.risk_level)}`}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span className="font-medium text-sm">
                    Intensidad: {hotspot.intensity}%
                  </span>
                </div>
                <span className="text-xs">
                  {formatTimeSince(hotspot.last_incident)}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                <span>📍 {hotspot.location.lat.toFixed(4)}, {hotspot.location.lng.toFixed(4)}</span>
                <span>📊 {hotspot.incident_count} incidentes</span>
              </div>
              
              <div className="flex flex-wrap gap-1">
                {hotspot.crime_types.map((type, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {type.replace('_', ' ')}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Integración ECU911 */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="font-medium text-blue-900 mb-3 flex items-center">
          <Eye className="w-4 h-4 mr-2" />
          Integración ECU911
        </h3>
        
        <div className="space-y-2 text-sm text-blue-800">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${ecu911Connected ? 'bg-green-500' : 'bg-gray-400'}`}></div>
            <span>Conexión con Sistema Nacional de Emergencias</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Alertas en tiempo real activadas</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>Coordinación con UPC locales</span>
          </div>
        </div>
        
        <div className="mt-3 p-2 bg-blue-100 rounded text-xs text-blue-700">
          💡 Las rutas seguras se calculan considerando datos oficiales de ECU911 y reportes ciudadanos verificados.
        </div>
      </Card>

      {/* Estadísticas por Ciudad */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Estadísticas - {selectedCity}</h3>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Zonas Seguras</span>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-green-600">78%</span>
              <span className="text-xs text-gray-500">del área urbana</span>
            </div>
          </div>
          <div>
            <span className="text-gray-600">Reducción Delitos</span>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-blue-600">-15%</span>
              <span className="text-xs text-gray-500">últimos 30 días</span>
            </div>
          </div>
          <div>
            <span className="text-gray-600">Rutas Monitoreadas</span>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-purple-600">124</span>
              <span className="text-xs text-gray-500">principales</span>
            </div>
          </div>
          <div>
            <span className="text-gray-600">Tiempo Respuesta</span>
            <div className="flex items-center space-x-1">
              <span className="font-bold text-orange-600">4.2min</span>
              <span className="text-xs text-gray-500">promedio ECU911</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
