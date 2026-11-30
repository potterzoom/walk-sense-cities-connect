
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Phone, MapPin, Users, Clock, Wifi, WifiOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const EmergencyMode = () => {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [emergencyTimer, setEmergencyTimer] = useState(0);
  const [connectionTimer, setConnectionTimer] = useState(0);
  const { toast } = useToast();

  // Simular conexión
  useEffect(() => {
    const interval = setInterval(() => {
      setIsConnected(Math.random() > 0.1); // 90% conectado
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Timer de conexión
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isConnected) {
      interval = setInterval(() => {
        setConnectionTimer(prev => prev + 1);
      }, 1000);
    } else {
      setConnectionTimer(0);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isConnected]);

  // Timer de emergencia
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isEmergencyActive) {
      interval = setInterval(() => {
        setEmergencyTimer(prev => prev + 1);
      }, 1000);
    } else {
      setEmergencyTimer(0);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isEmergencyActive]);

  const handleEmergencyAlert = async () => {
    if (!isConnected) {
      toast({
        title: "❌ Sin conexión",
        description: "No se puede activar emergencia sin conexión",
        variant: "destructive",
      });
      return;
    }

    setIsEmergencyActive(true);
    
    // Obtener perfil del usuario
    const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    
    // Simular llamadas de emergencia
    const emergencyCall = async (contact: any) => {
      return new Promise(resolve => {
        setTimeout(() => {
          toast({
            title: `📞 Llamando a ${contact.name}`,
            description: `Enviando alerta de emergencia...`,
          });
          resolve(true);
        }, 2000);
      });
    };

    // Llamar a contactos de emergencia
    if (userProfile.emergencyContacts?.length > 0) {
      userProfile.emergencyContacts.forEach((contact: any, index: number) => {
        setTimeout(() => emergencyCall(contact), index * 3000);
      });
    }

    // Llamar a servicios de emergencia
    setTimeout(() => {
      toast({
        title: "🚨 ECU 911 Notificado",
        description: "Servicios de emergencia han sido alertados",
        variant: "destructive",
      });
    }, 1000);

    // Auto-deactivate después de 5 minutos para demo
    setTimeout(() => {
      setIsEmergencyActive(false);
      toast({
        title: "✅ Emergencia finalizada",
        description: "Alerta de emergencia desactivada",
      });
    }, 300000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const emergencyContacts = JSON.parse(localStorage.getItem('userProfile') || '{}').emergencyContacts || [
    { name: "ECU 911", number: "911", relation: "Emergencias" },
    { name: "Policía Nacional", number: "101", relation: "Seguridad" },
    { name: "Bomberos", number: "102", relation: "Rescate" },
  ];

  return (
    <div className="space-y-4">
      {/* Estado de Conexión */}
      <Card className="p-3 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {isConnected ? (
              <Wifi className="w-4 h-4 text-emerald-600" />
            ) : (
              <WifiOff className="w-4 h-4 text-red-600" />
            )}
            <span className={`text-sm font-medium ${isConnected ? 'text-emerald-600' : 'text-red-600'}`}>
              {isConnected ? 'Conectado' : 'Desconectado'}
            </span>
          </div>
          {isConnected && (
            <div className="flex items-center space-x-1 text-xs text-gray-600">
              <Clock className="w-3 h-3" />
              <span>{formatTime(connectionTimer)}</span>
            </div>
          )}
        </div>
      </Card>

      {/* Botón de Emergencia */}
      <Card className="p-4 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
        <div className="text-center space-y-3">
          <h3 className="font-semibold text-red-900 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Modo Emergencia
          </h3>
          
          <Button
            onClick={handleEmergencyAlert}
            disabled={isEmergencyActive || !isConnected}
            className={`w-full py-6 text-lg font-bold ${
              isEmergencyActive 
                ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {isEmergencyActive ? (
              <>
                <AlertTriangle className="w-6 h-6 mr-2 animate-pulse" />
                ALERTA ACTIVA - {formatTime(emergencyTimer)}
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
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-red-800">
                    Ubicación compartida: Malecón 2000, Guayaquil
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-red-800">
                    Realizando llamadas automáticas...
                  </span>
                </div>
              </div>
            </div>
          )}
          
          {!isConnected && (
            <div className="bg-gray-100 rounded-lg p-3 mt-3">
              <span className="text-sm text-gray-600">
                ⚠️ Función no disponible sin conexión
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* Contactos de Emergencia */}
      <Card className="p-4 bg-white/60 backdrop-blur-sm border-0 shadow-sm">
        <h4 className="font-medium text-gray-900 mb-3 flex items-center">
          <Users className="w-4 h-4 mr-2" />
          Contactos de Emergencia ({emergencyContacts.length})
        </h4>
        <div className="space-y-2">
          {emergencyContacts.map((contact: any, index: number) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-600" />
                <div>
                  <span className="text-sm font-medium">{contact.name}</span>
                  <div className="text-xs text-gray-500">{contact.relation}</div>
                </div>
              </div>
              <Badge className="bg-emerald-100 text-emerald-800 text-xs">
                {contact.number || contact.phone}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
