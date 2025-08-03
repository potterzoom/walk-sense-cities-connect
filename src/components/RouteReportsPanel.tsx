
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Download, 
  Eye, 
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  BarChart3
} from "lucide-react";

interface RouteReport {
  id: string;
  title: string;
  date: string;
  type: 'safety' | 'accessibility' | 'usage' | 'optimization';
  status: 'completed' | 'processing' | 'error';
  summary: string;
  metrics: {
    routesAnalyzed: number;
    safetyScore: number;
    recommendations: number;
  };
}

export const RouteReportsPanel = () => {
  const [reports, setReports] = useState<RouteReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carga de informes
    const generateReports = () => {
      const mockReports: RouteReport[] = [
        {
          id: '1',
          title: 'Análisis de Seguridad - Centro Histórico',
          date: new Date().toISOString().split('T')[0],
          type: 'safety',
          status: 'completed',
          summary: 'Evaluación completa de 24 rutas en el centro histórico de Guayaquil',
          metrics: {
            routesAnalyzed: 24,
            safetyScore: 82,
            recommendations: 8
          }
        },
        {
          id: '2',
          title: 'Informe de Accesibilidad - Malecón 2000',
          date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
          type: 'accessibility',
          status: 'completed',
          summary: 'Análisis de barreras arquitectónicas y rutas accesibles',
          metrics: {
            routesAnalyzed: 15,
            safetyScore: 78,
            recommendations: 12
          }
        },
        {
          id: '3',
          title: 'Optimización de Rutas - Tiempo Real',
          date: new Date().toISOString().split('T')[0],
          type: 'optimization',
          status: 'processing',
          summary: 'Análisis en curso de patrones de tráfico peatonal',
          metrics: {
            routesAnalyzed: 45,
            safetyScore: 85,
            recommendations: 6
          }
        },
        {
          id: '4',
          title: 'Estadísticas de Uso - Última Semana',
          date: new Date(Date.now() - 604800000).toISOString().split('T')[0],
          type: 'usage',
          status: 'completed',
          summary: 'Análisis de uso de rutas y preferencias de usuarios',
          metrics: {
            routesAnalyzed: 67,
            safetyScore: 79,
            recommendations: 15
          }
        }
      ];
      setReports(mockReports);
      setLoading(false);
    };

    setTimeout(generateReports, 1000);
  }, []);

  const getTypeIcon = (type: RouteReport['type']) => {
    switch (type) {
      case 'safety':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'accessibility':
        return <CheckCircle2 className="w-4 h-4 text-blue-600" />;
      case 'usage':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'optimization':
        return <BarChart3 className="w-4 h-4 text-purple-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTypeColor = (type: RouteReport['type']) => {
    switch (type) {
      case 'safety':
        return 'bg-red-100 text-red-800';
      case 'accessibility':
        return 'bg-blue-100 text-blue-800';
      case 'usage':
        return 'bg-green-100 text-green-800';
      case 'optimization':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: RouteReport['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <Card className="p-4">
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Informes de Rutas</h3>
        </div>
        <Button size="sm" variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Exportar Todo
        </Button>
      </div>

      <div className="space-y-3">
        {reports.map((report) => (
          <Card key={report.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                {getTypeIcon(report.type)}
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{report.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{report.summary}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getStatusColor(report.status)}>
                  {report.status === 'completed' && 'Completado'}
                  {report.status === 'processing' && 'Procesando'}
                  {report.status === 'error' && 'Error'}
                </Badge>
                <Badge className={getTypeColor(report.type)}>
                  {report.type === 'safety' && 'Seguridad'}
                  {report.type === 'accessibility' && 'Accesibilidad'}
                  {report.type === 'usage' && 'Uso'}
                  {report.type === 'optimization' && 'Optimización'}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-3 text-sm">
              <div className="text-center">
                <div className="font-semibold text-gray-900">{report.metrics.routesAnalyzed}</div>
                <div className="text-gray-600">Rutas Analizadas</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-900">{report.metrics.safetyScore}%</div>
                <div className="text-gray-600">Puntuación Media</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-gray-900">{report.metrics.recommendations}</div>
                <div className="text-gray-600">Recomendaciones</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                <span>{new Date(report.date).toLocaleDateString('es-ES')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Eye className="w-4 h-4 mr-1" />
                  Ver
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="w-4 h-4 mr-1" />
                  Descargar
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {reports.length === 0 && (
        <Card className="p-6 text-center">
          <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
          <h3 className="font-medium text-gray-900 mb-1">No hay informes disponibles</h3>
          <p className="text-gray-600">Los informes aparecerán aquí cuando se generen.</p>
        </Card>
      )}
    </div>
  );
};
