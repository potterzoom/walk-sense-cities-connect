
import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { EnvironmentalStatus } from "@/components/EnvironmentalStatus";
import { SmartRoutes } from "@/components/SmartRoutes";
import { FieldNotes } from "@/components/FieldNotes";
import { ActivityPanel } from "@/components/ActivityPanel";
import { CommunityReports } from "@/components/CommunityReports";
import { NavigationTabs } from "@/components/NavigationTabs";
import { EmergencyMode } from "@/components/EmergencyMode";
import { AccessibilityFeatures } from "@/components/AccessibilityFeatures";
import { PublicTransportIntegration } from "@/components/PublicTransportIntegration";
import { EcuadorSafetyIndicators } from "@/components/EcuadorSafetyIndicators";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";
import { RealtimeAlertsPanel } from "@/components/RealtimeAlertsPanel";
import { GeospatialRoutes } from "@/components/GeospatialRoutes";
import { UserProfile } from "@/components/UserProfile";
import { InteractiveRouteMap } from "@/components/InteractiveRouteMap";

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
      <DashboardHeader />
      
      <main className="container mx-auto px-4 pb-20 pt-6">
        {renderContent()}
      </main>

      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <PWAInstallPrompt />
    </div>
  );
};

export default Index;
