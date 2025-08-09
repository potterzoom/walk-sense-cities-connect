
import { Bell, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertsModal } from "./AlertsModal";
import { SettingsModal } from "./SettingsModal";
import { UserProfileModal } from "./UserProfileModal";

export const TopBar = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-emerald-100 sticky top-0 z-50">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Dashboard</h2>
            <p className="text-sm text-gray-600">Bienvenido a tu experiencia de navegación inteligente</p>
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
