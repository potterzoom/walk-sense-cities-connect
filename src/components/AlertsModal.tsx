
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, AlertTriangle, Info, CheckCircle, X } from "lucide-react";

export const AlertsModal = ({ children }: { children: React.ReactNode }) => {
  const [alerts] = useState([
    {
      id: 1,
      type: "warning",
      title: "Tráfico intenso",
      message: "Congestión en Av. 9 de Octubre",
      time: "Hace 5 min",
      location: "Guayaquil Centro"
    },
    {
      id: 2,
      type: "info",
      title: "Nueva ruta disponible",
      message: "Ruta optimizada para evitar construcción",
      time: "Hace 10 min",
      location: "Quito Norte"
    },
    {
      id: 3,
      type: "success",
      title: "Ruta completada",
      message: "Has llegado a tu destino",
      time: "Hace 15 min",
      location: "Cuenca"
    }
  ]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case "info":
        return <Info className="w-4 h-4 text-blue-500" />;
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-orange-50 border-orange-200";
      case "info":
        return "bg-blue-50 border-blue-200";
      case "success":
        return "bg-green-50 border-green-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Alertas y Notificaciones</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {alerts.map((alert) => (
            <Card key={alert.id} className={`p-3 ${getAlertColor(alert.type)}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{alert.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {alert.location}
                      </Badge>
                      <span className="text-xs text-gray-500">{alert.time}</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="p-1">
                  <X className="w-3 h-3" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button variant="outline" size="sm">
            Marcar todas como leídas
          </Button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
            Ver todas
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
