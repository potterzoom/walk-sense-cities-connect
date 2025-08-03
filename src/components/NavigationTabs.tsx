
import { Home, Route, Shield, BookOpen, Activity, Users, User } from "lucide-react";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const NavigationTabs = ({ activeTab, onTabChange }: NavigationTabsProps) => {
  const tabs = [
    { id: "dashboard", label: "Inicio", icon: Home },
    { id: "routes", label: "Rutas", icon: Route },
    { id: "safety", label: "Seguridad", icon: Shield },
    { id: "notes", label: "Notas", icon: BookOpen },
    { id: "activity", label: "Actividad", icon: Activity },
    { id: "community", label: "Comunidad", icon: Users },
    { id: "profile", label: "Perfil", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center space-y-1 px-2 py-1 rounded-lg transition-colors ${
                isActive
                  ? "text-emerald-600 bg-emerald-50"
                  : "text-gray-500 hover:text-emerald-600"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
