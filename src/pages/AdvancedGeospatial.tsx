
import { AdvancedGeospatialDashboard } from "@/components/AdvancedGeospatialDashboard";
import { Footer } from "@/components/Footer";

const AdvancedGeospatial = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      <div className="container mx-auto py-6">
        <AdvancedGeospatialDashboard />
      </div>
      <Footer />
    </div>
  );
};

export default AdvancedGeospatial;
