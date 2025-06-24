
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Phone, MapPin, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const EmergencyMode = () => {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const { toast } = useToast();

  const handleEmergencyAlert = () => {
    setIsEmergencyActive(true);
    
    // Simulate emergency alert
    toast({
      title: "🚨 Alerta de Emergencia Activada",
      description: "Se ha notificado a tus contactos de emergencia y Policía Nacional",
      variant: "destructive",
    });

    // Auto-deactivate after 30 seconds for demo
    setTimeout(() => {
      setIsEmergencyActive(false);
    }, 30000);
  };

  const emergencyContacts = [
    { name: "Familia", number: "911", icon: Users },
    { name: "Policía Nacional", number: "101", icon: Phone },
    { name: "ECU 911", number: "911", icon: AlertTriangle },
  ];

  return (
    <div className="space-y-4">
      {/* Emergency Button */}
      <Card className="p-4 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
        <div className="text-center space-y-3">
          <h3 className="font-semibold text-red-900 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Modo Emergencia
          </h3>
          <Button
            onClick={handleEmergencyAlert}
            disabled={isEmergencyActive}
            className={`w-full py-6 text-lg font-bold ${
              isEmergencyActive 
                ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {isEmergencyActive ? (
              <>
                <AlertTriangle className="w-6 h-6 mr-2 animate-pulse" />
                ALERTA ACTIVA
              </>
            ) : (
              <>
                <AlertTriangle className="w-6 h-6 mr-2" />
                ACTIVAR EMERGENCIA
              </>
            )}
          </Button>
          
          {isEmergencyActive && (
            <div className="bg-red-100 rounded-lg p-3 mt-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-800">
                  Ubicación compartida: Malecón 2000, Guayaquil
                </span>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Emergency Contacts */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h4 className="font-medium text-gray-900 mb-3">Contactos de Emergencia</h4>
        <div className="space-y-2">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <contact.icon className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">{contact.name}</span>
              </div>
              <span className="text-sm text-emerald-600 font-medium">{contact.number}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
