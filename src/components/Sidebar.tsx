
import { Home, Route, Shield, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const tabs = [
    { id: "dashboard", label: "Inicio", icon: Home },
    { id: "routes", label: "Rutas", icon: Route },
    { id: "safety", label: "Seguridad", icon: Shield },
    { id: "community", label: "Comunidad", icon: Users },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <Card className={`${isCollapsed ? 'w-16' : 'w-60'} hidden md:flex h-full bg-white/90 backdrop-blur-sm border-r border-emerald-100 flex-col transition-all duration-300 relative`}>
      {/* Toggle Button */}
      <Button
        onClick={() => setIsCollapsed(!isCollapsed)}
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-8 bg-white border border-emerald-100 rounded-full shadow-sm z-10 hover:bg-emerald-50"
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </Button>

      {/* Logo */}
      <div className={`${isCollapsed ? 'p-3' : 'p-6'} border-b border-emerald-100 transition-all duration-300`}>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">W+</span>
          </div>
          {!isCollapsed && (
            <div className="transition-opacity duration-300">
              <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">
                WALK+
              </h1>
              <p className="text-xs text-gray-600">Smart Cities</p>
            </div>
          )}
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
                className={`w-full flex items-center ${isCollapsed ? 'justify-center px-2' : 'space-x-3 px-4'} py-3 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 font-medium"
                    : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                }`}
                title={isCollapsed ? tab.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="transition-opacity duration-300">{tab.label}</span>}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer info */}
      <div className={`${isCollapsed ? 'p-2' : 'p-4'} border-t border-emerald-100 transition-all duration-300`}>
        <div className="text-center">
          <div className="text-xs text-gray-500">Ecuador 🇪🇨</div>
          {!isCollapsed && <div className="text-xs text-gray-400">v1.0.0</div>}
        </div>
      </div>
      </Card>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navegación principal"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-emerald-100 shadow-lg"
      >
        <div className="grid grid-cols-4 gap-1 px-2 py-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-xs transition-colors ${
                  isActive
                    ? "bg-emerald-100 text-emerald-700 font-semibold"
                    : "text-gray-600 hover:bg-emerald-50"
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
