
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Moon, 
  Sun, 
  Users, 
  Eye,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

export const EcuadorSafetyIndicators = () => {
  const safetyIndicators = [
    {
      icon: Sun,
      label: "Zona Iluminada",
      status: "good",
      description: "Buena iluminación nocturna"
    },
    {
      icon: Users,
      label: "Zona Concurrida", 
      status: "good",
      description: "Alto flujo peatonal"
    },
    {
      icon: Eye,
      label: "Vigilancia Policial",
      status: "medium",
      description: "Patrullaje regular"
    },
    {
      icon: Shield,
      label: "UPC Cercana",
      status: "good", 
      description: "UPC a 500m"
    },
    {
      icon: Moon,
      label: "Evitar Zona Oscura",
      status: "warning",
      description: "Poca iluminación"
    },
    {
      icon: AlertTriangle,
      label: "Zona de Riesgo",
      status: "danger",
      description: "Reportes recientes"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'warning':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'danger':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    return status === 'good' ? 
      <CheckCircle className="w-4 h-4" /> : 
      <AlertTriangle className="w-4 h-4" />;
  };

  const currentAreaSafety = {
    overall: "Segura",
    score: 85,
    factors: [
      "Zona comercial activa",
      "Buena iluminación",
      "Presencia policial regular",
      "Cámaras de seguridad"
    ]
  };

  return (
    <div className="space-y-4">
      {/* Current Area Safety */}
      <Card className="p-4 bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-emerald-600" />
            <span className="font-medium text-emerald-900">Área Actual: {currentAreaSafety.overall}</span>
          </div>
          <Badge className="bg-emerald-100 text-emerald-800">
            {currentAreaSafety.score}/100
          </Badge>
        </div>
        <div className="space-y-1">
          {currentAreaSafety.factors.map((factor, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm text-emerald-800">
              <CheckCircle className="w-3 h-3" />
              <span>{factor}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Safety Indicators Legend */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-3">Indicadores de Seguridad Ecuador</h3>
        <div className="grid grid-cols-1 gap-2">
          {safetyIndicators.map((indicator, index) => (
            <div 
              key={index} 
              className={`flex items-center space-x-3 p-2 rounded-lg border ${getStatusColor(indicator.status)}`}
            >
              <div className="flex items-center space-x-2">
                {getStatusIcon(indicator.status)}
                <indicator.icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{indicator.label}</p>
                <p className="text-xs opacity-80">{indicator.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Emergency Tips for Ecuador */}
      <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
        <h3 className="font-medium text-orange-900 mb-3">Consejos de Seguridad Ecuador</h3>
        <div className="space-y-2 text-sm text-orange-800">
          <div className="flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 mt-0.5 text-orange-600" />
            <span>Evita caminar solo/a en zonas oscuras o poco transitadas</span>
          </div>
          <div className="flex items-start space-x-2">
            <Shield className="w-4 h-4 mt-0.5 text-orange-600" />
            <span>Mantén tu celular cargado y ubicación compartida con familiares</span>
          </div>
          <div className="flex items-start space-x-2">
            <Users className="w-4 h-4 mt-0.5 text-orange-600" />
            <span>Prefiere rutas con presencia policial o UPC cercanas</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
