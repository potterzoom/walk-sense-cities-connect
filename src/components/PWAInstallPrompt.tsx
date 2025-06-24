
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, X } from "lucide-react";
import { useState } from "react";
import { usePWA } from "@/hooks/usePWA";

export const PWAInstallPrompt = () => {
  const [dismissed, setDismissed] = useState(false);
  const { isInstallable, installApp } = usePWA();

  if (!isInstallable || dismissed) return null;

  return (
    <Card className="fixed bottom-20 left-4 right-4 p-4 bg-emerald-50 border-emerald-200 z-50">
      <div className="flex items-center justify-between">
        <div className="flex-1 mr-3">
          <h3 className="font-semibold text-emerald-900 text-sm mb-1">
            Instalar WALK+
          </h3>
          <p className="text-xs text-emerald-700">
            Accede sin conexión y recibe alertas instantáneas
          </p>
        </div>
        <div className="flex space-x-2">
          <Button
            size="sm"
            onClick={installApp}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <Download className="w-4 h-4 mr-1" />
            Instalar
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setDismissed(true)}
            className="text-emerald-600"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
