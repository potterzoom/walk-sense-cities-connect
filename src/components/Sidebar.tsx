
import { Home, Route, Shield, BookOpen, Activity, Users, User } from "lucide-react";
import { Card } from "@/components/ui/card";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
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
    <Card className="w-64 h-full bg-white/90 backdrop-blur-sm border-r border-emerald-100 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-emerald-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">W+</span>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">
              WALK+
            </h1>
            <p className="text-xs text-gray-600">Smart Cities</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 font-medium"
                    : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer info */}
      <div className="p-4 border-t border-emerald-100">
        <div className="text-center">
          <div className="text-xs text-gray-500">Ecuador 🇪🇨</div>
          <div className="text-xs text-gray-400">v1.0.0</div>
        </div>
      </div>
    </Card>
  );
};
