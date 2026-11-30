
import { Bell, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertsModal } from "./AlertsModal";
import { SettingsModal } from "./SettingsModal";
import { UserProfileModal } from "./UserProfileModal";

interface TopBarProps {
  activeTab?: string;
}

const TAB_HEADERS: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: "Inicio", subtitle: "Entorno actual y tu actividad al caminar" },
  routes: { title: "Rutas", subtitle: "Mapa, transporte público y accesibilidad" },
  safety: { title: "Seguridad", subtitle: "Emergencia, alertas en vivo e indicadores" },
  community: { title: "Comunidad", subtitle: "Reportes ciudadanos, notas y perfil" },
};

export const TopBar = ({ activeTab = "dashboard" }: TopBarProps) => {
  const current = TAB_HEADERS[activeTab] ?? TAB_HEADERS.dashboard;

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-emerald-100 sticky top-0 z-50">
      <div className="px-4 md:px-6 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-gray-900 truncate">{current.title}</h2>
            <p className="text-xs md:text-sm text-gray-600 truncate">{current.subtitle}</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <AlertsModal>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"></span>
              </Button>
            </AlertsModal>
            
            <SettingsModal>
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
            </SettingsModal>
            
            <UserProfileModal>
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </UserProfileModal>
          </div>
        </div>
      </div>
    </header>
  );
};
