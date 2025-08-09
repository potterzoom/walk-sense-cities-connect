
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Settings, User, Bell, Map, Shield, Palette } from "lucide-react";

export const SettingsModal = ({ children }: { children: React.ReactNode }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    location: true,
    darkMode: false,
    autoRoute: true,
    voiceGuide: true,
    emergencyShare: false
  });

  const handleToggle = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }));
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Configuración</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {/* Perfil */}
          <Card className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <User className="w-4 h-4" />
              <h3 className="font-medium">Perfil</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Nombre</label>
                <Input defaultValue="Usuario Demo" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input defaultValue="usuario@email.com" />
              </div>
            </div>
          </Card>

          {/* Notificaciones */}
          <Card className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Bell className="w-4 h-4" />
              <h3 className="font-medium">Notificaciones</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Alertas de tráfico</span>
                <Switch 
                  checked={settings.notifications} 
                  onCheckedChange={() => handleToggle('notifications')} 
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Guía de voz</span>
                <Switch 
                  checked={settings.voiceGuide} 
                  onCheckedChange={() => handleToggle('voiceGuide')} 
                />
              </div>
            </div>
          </Card>

          {/* Navegación */}
          <Card className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Map className="w-4 h-4" />
              <h3 className="font-medium">Navegación</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Rutas automáticas</span>
                <Switch 
                  checked={settings.autoRoute} 
                  onCheckedChange={() => handleToggle('autoRoute')} 
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Compartir ubicación</span>
                <Switch 
                  checked={settings.location} 
                  onCheckedChange={() => handleToggle('location')} 
                />
              </div>
            </div>
          </Card>

          {/* Seguridad */}
          <Card className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Shield className="w-4 h-4" />
              <h3 className="font-medium">Seguridad</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Compartir en emergencia</span>
                <Switch 
                  checked={settings.emergencyShare} 
                  onCheckedChange={() => handleToggle('emergencyShare')} 
                />
              </div>
            </div>
          </Card>

          {/* Apariencia */}
          <Card className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Palette className="w-4 h-4" />
              <h3 className="font-medium">Apariencia</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Modo oscuro</span>
                <Switch 
                  checked={settings.darkMode} 
                  onCheckedChange={() => handleToggle('darkMode')} 
                />
              </div>
            </div>
          </Card>
        </div>
        
        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button variant="outline">
            Cancelar
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            Guardar cambios
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
