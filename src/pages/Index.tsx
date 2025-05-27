
import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { EnvironmentalStatus } from "@/components/EnvironmentalStatus";
import { SmartRoutes } from "@/components/SmartRoutes";
import { FieldNotes } from "@/components/FieldNotes";
import { ActivityPanel } from "@/components/ActivityPanel";
import { CommunityReports } from "@/components/CommunityReports";
import { NavigationTabs } from "@/components/NavigationTabs";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <EnvironmentalStatus />
            <SmartRoutes />
          </div>
        );
      case "routes":
        return <SmartRoutes expanded={true} />;
      case "notes":
        return <FieldNotes />;
      case "activity":
        return <ActivityPanel />;
      case "community":
        return <CommunityReports />;
      default:
        return (
          <div className="space-y-6">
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
    </div>
  );
};

export default Index;
