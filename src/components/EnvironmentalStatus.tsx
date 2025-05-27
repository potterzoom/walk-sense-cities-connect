
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Thermometer, Wind, Volume2, Sun } from "lucide-react";

export const EnvironmentalStatus = () => {
  const environmentalData = [
    {
      icon: Wind,
      label: "Calidad del Aire",
      value: "Buena",
      detail: "35 AQI",
      status: "good",
      color: "bg-emerald-500"
    },
    {
      icon: Thermometer,
      label: "Temperatura",
      value: "24°C",
      detail: "Ideal para caminar",
      status: "optimal",
      color: "bg-blue-500"
    },
    {
      icon: Volume2,
      label: "Nivel de Ruido",
      value: "Moderado",
      detail: "45 dB",
      status: "moderate",
      color: "bg-yellow-500"
    },
    {
      icon: Sun,
      label: "Índice UV",
      value: "Alto",
      detail: "UV 7",
      status: "warning",
      color: "bg-orange-500"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
      case "optimal":
        return "bg-emerald-100 text-emerald-800";
      case "moderate":
        return "bg-yellow-100 text-yellow-800";
      case "warning":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Estado Ambiental</h2>
        <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
          Actualizado hace 5 min
        </Badge>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {environmentalData.map((item, index) => (
          <Card key={index} className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-full ${item.color}`}>
                <item.icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-600">{item.label}</p>
                <p className="text-sm font-bold text-gray-900">{item.value}</p>
                <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                  {item.detail}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
