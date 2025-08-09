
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
import { Footer } from "@/components/Footer";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <EmergencyMode />
            <RealtimeAlertsPanel />
            <EnvironmentalStatus />
            <SmartRoutes />
          </div>
        );
      case "routes":
        return (
          <div className="space-y-6">
            <InteractiveRouteMap />
            <GeospatialRoutes />
            <AccessibilityFeatures />
            <PublicTransportIntegration />
            <SmartRoutes expanded={true} />
          </div>
        );
      case "safety":
        return (
          <div className="space-y-6">
            <EmergencyMode />
            <RealtimeAlertsPanel />
            <EcuadorSafetyIndicators />
          </div>
        );
      case "notes":
        return <FieldNotes />;
      case "activity":
        return <ActivityPanel />;
      case "community":
        return <CommunityReports />;
      case "profile":
        return <UserProfile />;
      default:
        return (
          <div className="space-y-6">
            <EmergencyMode />
            <RealtimeAlertsPanel />
            <EnvironmentalStatus />
            <SmartRoutes />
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
        <div className="flex-1 flex flex-col">
          <TopBar />
          
          <main className="flex-1 px-6 py-6">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Footer que ocupa todo el ancho */}
      <Footer />
      
      <PWAInstallPrompt />
    </div>
  );
};

export default Index;
