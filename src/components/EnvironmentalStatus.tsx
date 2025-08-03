
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Thermometer, Wind, Volume2, Sun, CloudRain, Gauge, Eye } from "lucide-react";
import { useState, useEffect } from "react";

export const EnvironmentalStatus = () => {
  const [environmentalData, setEnvironmentalData] = useState([
    {
      icon: Thermometer,
      label: "Temperatura",
      value: "24°C",
      detail: "Sensación: 26°C",
      status: "optimal",
      color: "bg-blue-500"
    },
    {
      icon: Wind,
      label: "Viento",
      value: "12 km/h",
      detail: "Dirección: NE",
      status: "good",
      color: "bg-cyan-500"
    },
    {
      icon: CloudRain,
      label: "Humedad",
      value: "68%",
      detail: "Probabilidad lluvia: 20%",
      status: "moderate",
      color: "bg-indigo-500"
    },
    {
      icon: Gauge,
      label: "Presión",
      value: "1013 hPa",
      detail: "Estable",
      status: "good",
      color: "bg-purple-500"
    },
    {
      icon: Eye,
      label: "Visibilidad",
      value: "10 km",
      detail: "Excelente",
      status: "optimal",
      color: "bg-teal-500"
    },
    {
      icon: Sun,
      label: "Índice UV",
      value: "Alto",
      detail: "UV 7 - Usar protección",
      status: "warning",
      color: "bg-orange-500"
    },
    {
      icon: Volume2,
      label: "Nivel Sonoro",
      value: "45 dB",
      detail: "Ambiente tranquilo",
      status: "good",
      color: "bg-emerald-500"
    }
  ]);

  // Simular actualización de datos cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setEnvironmentalData(prev => prev.map(item => {
        let newValue = item.value;
        let newStatus = item.status;
        
        // Simular variaciones realistas
        if (item.label === "Temperatura") {
          const temp = Math.floor(Math.random() * 10) + 20;
          newValue = `${temp}°C`;
          newStatus = temp > 28 ? "warning" : temp < 18 ? "moderate" : "optimal";
        } else if (item.label === "Viento") {
          const wind = Math.floor(Math.random() * 20) + 5;
          newValue = `${wind} km/h`;
          newStatus = wind > 25 ? "warning" : wind < 10 ? "moderate" : "good";
        } else if (item.label === "Humedad") {
          const humidity = Math.floor(Math.random() * 40) + 50;
          newValue = `${humidity}%`;
          newStatus = humidity > 80 ? "warning" : humidity < 30 ? "moderate" : "good";
        }
        
        return { ...item, value: newValue, status: newStatus };
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
      case "optimal":
        return "bg-emerald-100 text-emerald-800";
      case "moderate":
        return "bg-yellow-100 text-yellow-800";
      case "warning":
        return "bg-orange-100 text-orange-800";
      case "danger":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getAirQualityIndex = () => {
    const aqi = Math.floor(Math.random() * 50) + 25;
    let level = "Buena";
    let color = "text-emerald-600";
    
    if (aqi > 100) {
      level = "Peligrosa";
      color = "text-red-600";
    } else if (aqi > 50) {
      level = "Moderada";
      color = "text-yellow-600";
    }
    
    return { value: aqi, level, color };
  };

  const airQuality = getAirQualityIndex();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Condiciones Ambientales</h2>
        <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
          Actualizado hace 2 min
        </Badge>
      </div>

      {/* Calidad del Aire destacada */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-0 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-blue-500">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Calidad del Aire</p>
              <p className="text-xl font-bold text-gray-900">{airQuality.level}</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-2xl font-bold ${airQuality.color}`}>{airQuality.value}</p>
            <p className="text-xs text-gray-500">AQI</p>
          </div>
        </div>
      </Card>
      
      <div className="grid grid-cols-2 gap-3">
        {environmentalData.map((item, index) => (
          <Card key={index} className="p-3 bg-white/60 backdrop-blur-sm border-0 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-2">
              <div className={`p-2 rounded-full ${item.color}`}>
                <item.icon className="w-3 h-3 text-white" />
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

      {/* Alertas meteorológicas */}
      <Card className="p-3 bg-yellow-50 border-yellow-200">
        <div className="flex items-center space-x-2">
          <Sun className="w-4 h-4 text-yellow-600" />
          <div>
            <p className="text-sm font-medium text-yellow-800">Alerta Meteorológica</p>
            <p className="text-xs text-yellow-700">Posible lluvia ligera entre 15:00-17:00</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
