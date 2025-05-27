
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, MapPin, AlertTriangle, Construction, Trash2, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const CommunityReports = () => {
  const [reportType, setReportType] = useState("");
  const [reportDescription, setReportDescription] = useState("");
  const { toast } = useToast();

  const reportTypes = [
    { value: "trash", label: "Basura", icon: Trash2, color: "text-red-600" },
    { value: "infrastructure", label: "Infraestructura Dañada", icon: Construction, color: "text-orange-600" },
    { value: "safety", label: "Zona Peligrosa", icon: AlertTriangle, color: "text-yellow-600" },
    { value: "security", label: "Problema de Seguridad", icon: Shield, color: "text-purple-600" }
  ];

  const recentReports = [
    {
      id: 1,
      type: "infrastructure",
      title: "Acera dañada",
      description: "Baldosa suelta en el malecón, zona peligrosa para caminar",
      location: "Malecón 2000, Sector 3",
      time: "hace 30 min",
      status: "pending",
      votes: 12,
      photos: 2
    },
    {
      id: 2,
      type: "trash",
      title: "Acumulación de basura",
      description: "Contenedor desbordado afectando la experiencia de caminata",
      location: "Plaza Centenario",
      time: "hace 2 horas",
      status: "in_progress",
      votes: 8,
      photos: 1
    },
    {
      id: 3,
      type: "safety",
      title: "Iluminación deficiente",
      description: "Zona muy oscura por las noches, recomiendo evitar después de las 7pm",
      location: "Parque Lineal",
      time: "hace 1 día",
      status: "resolved",
      votes: 25,
      photos: 3
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "resolved": return "bg-emerald-100 text-emerald-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending": return "Pendiente";
      case "in_progress": return "En Proceso";
      case "resolved": return "Resuelto";
      default: return "Desconocido";
    }
  };

  const submitReport = () => {
    if (reportType && reportDescription.trim()) {
      toast({
        title: "Reporte enviado",
        description: "Tu reporte ha sido enviado a las autoridades locales. ¡Gracias por contribuir!",
      });
      setReportType("");
      setReportDescription("");
    }
  };

  const getTypeIcon = (type: string) => {
    const reportTypeConfig = reportTypes.find(rt => rt.value === type);
    return reportTypeConfig ? reportTypeConfig.icon : AlertTriangle;
  };

  const getTypeColor = (type: string) => {
    const reportTypeConfig = reportTypes.find(rt => rt.value === type);
    return reportTypeConfig ? reportTypeConfig.color : "text-gray-600";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Participación Ciudadana</h2>
        <Badge className="bg-blue-100 text-blue-800">
          {recentReports.length} reportes activos
        </Badge>
      </div>

      {/* Crear Nuevo Reporte */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h3 className="font-medium text-gray-900 mb-4">Reportar Incidencia</h3>
        <div className="space-y-4">
          <Select value={reportType} onValueChange={setReportType}>
            <SelectTrigger className="bg-white/80">
              <SelectValue placeholder="Selecciona el tipo de reporte" />
            </SelectTrigger>
            <SelectContent>
              {reportTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  <div className="flex items-center space-x-2">
                    <type.icon className={`w-4 h-4 ${type.color}`} />
                    <span>{type.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Textarea
            placeholder="Describe el problema y su ubicación específica..."
            value={reportDescription}
            onChange={(e) => setReportDescription(e.target.value)}
            className="bg-white/80"
            rows={3}
          />

          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Camera className="w-4 h-4 mr-2" />
              Agregar Foto
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <MapPin className="w-4 h-4 mr-2" />
              Ubicación Actual
            </Button>
          </div>

          <Button 
            onClick={submitReport} 
            disabled={!reportType || !reportDescription.trim()}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
          >
            Enviar Reporte
          </Button>
        </div>
      </Card>

      {/* Reportes de la Comunidad */}
      <div className="space-y-3">
        <h3 className="font-medium text-gray-900">Reportes de la Comunidad</h3>
        {recentReports.map((report) => {
          const IconComponent = getTypeIcon(report.type);
          return (
            <Card key={report.id} className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <IconComponent className={`w-5 h-5 mt-0.5 ${getTypeColor(report.type)}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-gray-900">{report.title}</h4>
                        <Badge className={getStatusColor(report.status)}>
                          {getStatusText(report.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{report.description}</p>
                      <div className="flex items-center space-x-3 text-xs text-gray-500">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{report.location}</span>
                        </span>
                        <span>{report.time}</span>
                        <span>📷 {report.photos}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="sm" className="text-xs">
                      👍 Apoyar ({report.votes})
                    </Button>
                    <Button variant="ghost" size="sm" className="text-xs">
                      💬 Comentar
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs text-blue-600">
                    Ver en mapa
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
