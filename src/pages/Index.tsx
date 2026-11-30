
import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { EnvironmentalStatus } from "@/components/EnvironmentalStatus";
import { SmartRoutes } from "@/components/SmartRoutes";
import { FieldNotes } from "@/components/FieldNotes";
import { ActivityPanel } from "@/components/ActivityPanel";
import { CommunityReports } from "@/components/CommunityReports";
import { EmergencyMode } from "@/components/EmergencyMode";
import { AccessibilityFeatures } from "@/components/AccessibilityFeatures";
import { PublicTransportIntegration } from "@/components/PublicTransportIntegration";
import { EcuadorSafetyIndicators } from "@/components/EcuadorSafetyIndicators";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";
import { RealtimeAlertsPanel } from "@/components/RealtimeAlertsPanel";
import { GeospatialRoutes } from "@/components/GeospatialRoutes";
import { UserProfile } from "@/components/UserProfile";
import { InteractiveRouteMap } from "@/components/InteractiveRouteMap";
import { AIRouteRecommender } from "@/components/AIRouteRecommender";
import { Footer } from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <EnvironmentalStatus />
            <ActivityPanel />
          </div>
        );
      case "routes":
        return (
          <Tabs defaultValue="map" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="map">Mapa y rutas</TabsTrigger>
              <TabsTrigger value="transport">Transporte</TabsTrigger>
              <TabsTrigger value="accessibility">Accesibilidad</TabsTrigger>
            </TabsList>
            <TabsContent value="map" className="space-y-6">
              <AIRouteRecommender />
              <InteractiveRouteMap />
              <SmartRoutes expanded={true} />
              <GeospatialRoutes />
            </TabsContent>
            <TabsContent value="transport" className="space-y-6">
              <PublicTransportIntegration />
            </TabsContent>
            <TabsContent value="accessibility" className="space-y-6">
              <AccessibilityFeatures />
            </TabsContent>
          </Tabs>
        );
      case "safety":
        return (
          <div className="space-y-6">
            <EmergencyMode />
            <RealtimeAlertsPanel />
            <EcuadorSafetyIndicators />
          </div>
        );
      case "community":
        return (
          <Tabs defaultValue="reports" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="reports">Reportes</TabsTrigger>
              <TabsTrigger value="notes">Notas</TabsTrigger>
              <TabsTrigger value="profile">Perfil</TabsTrigger>
            </TabsList>
            <TabsContent value="reports" className="space-y-6">
              <CommunityReports />
            </TabsContent>
            <TabsContent value="notes" className="space-y-6">
              <FieldNotes />
            </TabsContent>
            <TabsContent value="profile" className="space-y-6">
              <UserProfile />
            </TabsContent>
          </Tabs>
        );
      default:
        return (
          <div className="space-y-6">
            <EnvironmentalStatus />
            <ActivityPanel />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-teal-50">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar activeTab={activeTab} />
          
          <main className="flex-1 px-4 md:px-6 py-4 md:py-6 pb-24 md:pb-6">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Footer que ocupa todo el ancho */}
      <div className="pb-16 md:pb-0">
        <Footer />
      </div>
      
      <PWAInstallPrompt />
    </div>
  );
};

export default Index;
