
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Clock, Award, Settings, LogOut } from "lucide-react";

export const UserProfileModal = ({ children }: { children: React.ReactNode }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>Mi Perfil</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Avatar y info básica */}
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full mx-auto mb-3 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">UD</span>
            </div>
            <h3 className="text-lg font-semibold">Usuario Demo</h3>
            <p className="text-gray-600">usuario@email.com</p>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-3 text-center">
              <div className="text-2xl font-bold text-emerald-600">12</div>
              <div className="text-sm text-gray-600">Rutas completadas</div>
            </Card>
            <Card className="p-3 text-center">
              <div className="text-2xl font-bold text-emerald-600">48</div>
              <div className="text-sm text-gray-600">Km recorridos</div>
            </Card>
          </div>

          {/* Información adicional */}
          <Card className="p-3">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-500" />
                <div>
                  <div className="font-medium">Ubicación actual</div>
                  <div className="text-sm text-gray-600">Guayaquil, Ecuador</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-gray-500" />
                <div>
                  <div className="font-medium">Último viaje</div>
                  <div className="text-sm text-gray-600">Hace 2 horas</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="w-4 h-4 text-gray-500" />
                <div className="flex items-center space-x-2">
                  <span className="font-medium">Nivel:</span>
                  <Badge className="bg-emerald-100 text-emerald-700">Explorador</Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Acciones */}
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <Settings className="w-4 h-4 mr-2" />
              Editar perfil
            </Button>
            <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
