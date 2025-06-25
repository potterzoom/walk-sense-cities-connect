
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Database, Globe, MapPin, TrendingUp } from "lucide-react";
import { ecuadorConfig, getNationalDataEndpoints } from "@/config/ecuadorConfig";
import { useToast } from "@/hooks/use-toast";

interface INECData {
  indicadorUrbano: string;
  valor: number;
  ciudad: string;
  año: number;
}

interface MunicipalApiStatus {
  ciudad: string;
  status: 'connected' | 'disconnected' | 'error';
  lastUpdate: string;
  dataPoints: number;
}

export const EcuadorDataIntegration = () => {
  const [inecData, setInecData] = useState<INECData[]>([]);
  const [apiStatus, setApiStatus] = useState<MunicipalApiStatus[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    initializeDataSources();
  }, []);

  const initializeDataSources = async () => {
    setLoading(true);
    
    try {
      // Simular datos del INEC
      const mockINECData: INECData[] = [
        { indicadorUrbano: 'Densidad Poblacional', valor: 1200, ciudad: 'Quito', año: 2022 },
        { indicadorUrbano: 'Cobertura Alcantarillado', valor: 85, ciudad: 'Quito', año: 2022 },
        { indicadorUrbano: 'Densidad Poblacional', valor: 980, ciudad: 'Guayaquil', año: 2022 },
        { indicadorUrbano: 'Riesgo Inundación', valor: 35, ciudad: 'Guayaquil', año: 2022 },
        { indicadorUrbano: 'Patrimonio Protegido', valor: 92, ciudad: 'Cuenca', año: 2022 }
      ];
      
      // Simular estado de APIs municipales
      const mockApiStatus: MunicipalApiStatus[] = [
        {
          ciudad: 'Quito',
          status: 'connected',
          lastUpdate: new Date().toISOString(),
          dataPoints: 1250
        },
        {
          ciudad: 'Guayaquil', 
          status: 'connected',
          lastUpdate: new Date(Date.now() - 3600000).toISOString(),
          dataPoints: 890
        },
        {
          ciudad: 'Cuenca',
          status: 'disconnected',
          lastUpdate: new Date(Date.now() - 86400000).toISOString(),
          dataPoints: 340
        }
      ];

      setInecData(mockINECData);
      setApiStatus(mockApiStatus);
      
    } catch (error) {
      toast({
        title: "Error de Conexión",
        description: "No se pudieron cargar los datos nacionales",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-100 text-green-800';
      case 'disconnected': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diff < 60) return `Hace ${diff}m`;
    if (diff < 1440) return `Hace ${Math.floor(diff / 60)}h`;
    return `Hace ${Math.floor(diff / 1440)}d`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Integración de Datos Ecuador</h2>
        <Button
          onClick={initializeDataSources}
          disabled={loading}
          variant="outline"
          size="sm"
        >
          {loading ? 'Actualizando...' : 'Actualizar'}
        </Button>
      </div>

      {/* Población Urbana Nacional */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="font-medium text-blue-900 mb-3 flex items-center">
          <TrendingUp className="w-4 h-4 mr-2" />
          Datos Nacionales INEC 2022
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{ecuadorConfig.datosNacionales.poblacionUrbana}%</p>
            <p className="text-blue-700">Población Urbana</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{ecuadorConfig.datosNacionales.superficieUrbana.Quito}</p>
            <p className="text-blue-700">km² Quito</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{ecuadorConfig.datosNacionales.superficieUrbana.Guayaquil}</p>
            <p className="text-blue-700">km² Guayaquil</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{ecuadorConfig.datosNacionales.superficieUrbana.Cuenca}</p>
            <p className="text-blue-700">km² Cuenca</p>
          </div>
        </div>
      </Card>

      {/* APIs Municipales Status */}
      <Card className="p-4">
        <h3 className="font-medium text-gray-900 mb-4 flex items-center">
          <Database className="w-4 h-4 mr-2" />
          Estado APIs Municipales
        </h3>
        <div className="space-y-3">
          {apiStatus.map((api) => (
            <div key={api.ciudad} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900">{api.ciudad}</p>
                  <p className="text-xs text-gray-500">{api.dataPoints} puntos de datos</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getStatusColor(api.status)}>
                  {api.status === 'connected' ? 'Conectado' : api.status === 'disconnected' ? 'Desconectado' : 'Error'}
                </Badge>
                <span className="text-xs text-gray-500">
                  {formatTimeAgo(api.lastUpdate)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Indicadores INEC */}
      <Card className="p-4">
        <h3 className="font-medium text-gray-900 mb-4 flex items-center">
          <Globe className="w-4 h-4 mr-2" />
          Indicadores Urbanos INEC
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {inecData.map((indicador, index) => (
            <div key={index} className="p-3 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm text-gray-900">{indicador.indicadorUrbano}</span>
                <Badge variant="outline">{indicador.ciudad}</Badge>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-blue-600">
                  {indicador.valor}
                  {indicador.indicadorUrbano.includes('Cobertura') || 
                   indicador.indicadorUrbano.includes('Riesgo') || 
                   indicador.indicadorUrbano.includes('Patrimonio') ? '%' : ''}
                </span>
                <span className="text-xs text-gray-500">({indicador.año})</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Endpoints Disponibles */}
      <Card className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200">
        <h3 className="font-medium text-emerald-900 mb-4 flex items-center">
          <AlertCircle className="w-4 h-4 mr-2" />
          Integraciones Disponibles
        </h3>
        <div className="space-y-3 text-sm">
          <div>
            <strong className="text-emerald-800">Datos Abiertos:</strong>
            <div className="ml-4 space-y-1 text-emerald-700">
              <div>• Quito Abierto - Transporte, Obras, Seguridad</div>
              <div>• Guayaquil Datos Abiertos - Urbanismo, Inundaciones</div>
              <div>• Cuenca Movilidad - Transporte Público, Patrimonio</div>
            </div>
          </div>
          <div>
            <strong className="text-emerald-800">APIs Nacionales:</strong>
            <div className="ml-4 space-y-1 text-emerald-700">
              <div>• INEC - Indicadores urbanos y censo de vivienda</div>
              <div>• Registro Nacional - Infracciones de ruido y tránsito</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
