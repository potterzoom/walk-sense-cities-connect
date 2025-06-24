
import { Button } from "@/components/ui/button";
import { MapPin, Users, Calendar, BarChart, MessageSquare, Shield } from "lucide-react";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const NavigationTabs = ({ activeTab, onTabChange }: NavigationTabsProps) => {
  const tabs = [
    { id: "dashboard", label: "Inicio", icon: BarChart },
    { id: "routes", label: "Rutas", icon: MapPin },
    { id: "safety", label: "Seguridad", icon: Shield },
    { id: "notes", label: "Notas", icon: MessageSquare },
    { id: "community", label: "Comunidad", icon: Users },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant="ghost"
            size="sm"
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center space-y-1 flex-1 h-auto py-2 ${
              activeTab === tab.id
                ? "text-emerald-600 bg-emerald-50"
                : "text-gray-600 hover:text-emerald-600"
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{tab.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
};
